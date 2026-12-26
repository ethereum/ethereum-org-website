"use client"

import {
  type FormEvent,
  useEffect,
  useId,
  useState,
  useSyncExternalStore,
} from "react"
import { Dices, KeyRound, Wallet } from "lucide-react"
import dynamic from "next/dynamic"
import { useTranslations } from "next-intl"

import { Button } from "@/components/ui/buttons/Button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog-modal"
import Input from "@/components/ui/input"

import {
  CHALLENGE_HEADER,
  isCancelled,
  settleSession,
  solveAccountChallenge,
} from "./api"
import { useAccount, useSaveDisplayName } from "./use-account"

import { authClient } from "@/lib/auth/client"
import {
  DISPLAY_NAME_MAX,
  generateDisplayName,
  isGeneratedName,
  normalizeDisplayName,
} from "@/lib/auth/display-name"

// A session started this soon after its account was made by the sign-in
// that created it (both server times, so the device clock doesn't matter).
// A name already changed means the step was done: a quick second sign-in
// skips it
const NEW_ACCOUNT_MS = 60 * 1000

// The name step outlives the sign-in dialog: callers unmount that once the
// session turns signed-in, so `NewAccountNameDialog` shows it instead
let pendingName: string | null = null
const nameListeners = new Set<() => void>()
const setPendingName = (name: string | null) => {
  pendingName = name
  nameListeners.forEach((listener) => listener())
}
const subscribeName = (listener: () => void) => {
  nameListeners.add(listener)
  return () => void nameListeners.delete(listener)
}

interface NameStepProps {
  /** The generated name the account started with */
  initial: string
  onDone: () => void
}

/**
 * A new account's one extra screen: keep the generated name, shuffle for
 * another or type one. Closing the dialog keeps the generated name
 */
const NameStep = ({ initial, onDone }: NameStepProps) => {
  const t = useTranslations("component-account")
  const saveName = useSaveDisplayName()
  const id = useId()
  const [draft, setDraft] = useState(initial)
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  // Shuffle leaves focus on its button, so the new name is read out here
  const [shuffled, setShuffled] = useState("")

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    if (normalizeDisplayName(draft) === initial) return onDone()
    setBusy(true)
    setError(null)
    const refusal = await saveName(draft)
    setBusy(false)
    if (refusal) return setError(refusal)
    onDone()
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>{t("account-name-step-title")}</DialogTitle>
      </DialogHeader>
      <DialogDescription>
        {t("account-name-step-description")}
      </DialogDescription>
      <form onSubmit={submit} className="flex flex-col gap-3">
        <div className="flex gap-2">
          <Input
            id={id}
            autoFocus
            value={draft}
            maxLength={DISPLAY_NAME_MAX * 2}
            autoComplete="nickname"
            aria-label={t("account-name-label")}
            aria-describedby={`${id}-error`}
            aria-invalid={!!error || undefined}
            onChange={(event) => {
              setDraft(event.target.value)
              setError(null)
            }}
            className="w-full min-w-0 bg-background font-bold"
          />
          <Button
            type="button"
            variant="outline"
            isSecondary
            aria-label={t("account-name-shuffle")}
            title={t("account-name-shuffle")}
            onClick={() => {
              const name = generateDisplayName()
              setDraft(name)
              setShuffled(name)
              setError(null)
            }}
            className="shrink-0"
          >
            <Dices aria-hidden />
          </Button>
          <span aria-live="polite" className="sr-only">
            {shuffled}
          </span>
        </div>
        {/* Kept mounted so a refusal is announced when it appears */}
        <p
          id={`${id}-error`}
          role="status"
          className="m-0 text-sm font-bold text-error empty:hidden"
        >
          {error}
        </p>
        <Button type="submit" disabled={busy}>
          {t("account-name-step-continue")}
        </Button>
      </form>
    </>
  )
}

/**
 * A new account's name step, mounted once on each page that offers sign-in
 * (the courses layout), so it survives the sign-in dialog unmounting
 */
export const NewAccountNameDialog = () => {
  const name = useSyncExternalStore(
    subscribeName,
    () => pendingName,
    () => null
  )
  return (
    <Dialog
      variant="stacked"
      open={name !== null}
      onOpenChange={(next) => !next && setPendingName(null)}
    >
      <DialogContent className="flow block max-w-md">
        {name !== null && (
          <NameStep initial={name} onDone={() => setPendingName(null)} />
        )}
      </DialogContent>
    </Dialog>
  )
}

const loadWalletSign = () => import("./wallet-sign")

const WalletSign = dynamic(loadWalletSign, { ssr: false })

interface SignInDialogProps {
  trigger: React.ReactNode
  /** After sign-in, before the dialog closes: e.g. move local progress over */
  onSignedIn?: () => void | Promise<void>
}

/**
 * Passkey or wallet: no email, no password, and one screen for signing in or
 * up. A wallet with no account gets one; without a wallet, the wallet's
 * connect modal offers to get one. Browsers report "no passkey here" the
 * same as a cancel, so a passkey that doesn't sign in offers to create one.
 * Site-wide, so any feature can ask someone to sign in.
 */
const SignInDialog = ({ trigger, onSignedIn }: SignInDialogProps) => {
  const t = useTranslations("component-account")
  const { refetch } = useAccount()
  const [open, setOpen] = useState(false)
  // Stepped aside, still open, while the wallet's connect modal is up
  const [hidden, setHidden] = useState(false)
  const [busy, setBusy] = useState(false)
  const [walletBusy, setWalletBusy] = useState(false)
  const [walletStart, setWalletStart] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [offerCreate, setOfferCreate] = useState(false)

  // Fetch the wallet chunk ahead of the first open
  useEffect(() => {
    void loadWalletSign()
  }, [])

  const close = () => {
    setOpen(false)
    setHidden(false)
  }

  // `newAccount`: a guest's first passkey keeps the guest's older account
  // row, so the timing below can't tell it's new
  const finish = async (newAccount = false) => {
    refetch()
    await onSignedIn?.()
    close()
    try {
      const { data } = await authClient.getSession()
      if (
        data &&
        (newAccount ||
          new Date(data.session.createdAt).getTime() -
            new Date(data.user.createdAt).getTime() <
            NEW_ACCOUNT_MS) &&
        isGeneratedName(data.user.name)
      )
        setPendingName(data.user.name)
    } catch {
      // Signed in either way; the name can still be changed on the profile
    }
  }

  const run = async (
    action: () => Promise<{ error: unknown } | void>,
    onFailed = () => setError(t("account-error")),
    newAccount = false
  ) => {
    setBusy(true)
    setError(null)
    try {
      await settleSession()
      const result = await action()
      // A rate limit: retrying now only fails again
      if (result?.error && (result.error as { status?: number }).status === 429)
        setError(t("account-error-busy"))
      else if (result?.error) onFailed()
      else await finish(newAccount)
    } catch (caught) {
      if (!isCancelled(caught)) setError(t("account-error"))
    } finally {
      setBusy(false)
    }
  }

  const signInWithPasskey = () =>
    run(
      async () => {
        const result = await authClient.signIn.passkey()
        // No answer doesn't mean no passkey: don't offer to create another
        if (result.error?.status === 0) throw new Error("No answer")
        return result
      },
      () => setOfferCreate(true)
    )

  const createWithPasskey = () =>
    run(
      async () =>
        authClient.passkey.addPasskey({
          name: t("account-passkey-default-name"),
          createSession: true,
          fetchOptions: {
            headers: { [CHALLENGE_HEADER]: await solveAccountChallenge() },
          },
        }),
      undefined,
      true
    )

  return (
    <Dialog
      variant="stacked"
      open={open && !hidden}
      onOpenChange={(next) => {
        setOpen(next)
        if (next) {
          setError(null)
          setOfferCreate(false)
          setWalletStart(0)
          setHidden(false)
        }
      }}
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      {/* Flow rhythm instead of the dialog's grid gap */}
      <DialogContent className="flow block max-w-md">
        <DialogHeader>
          <DialogTitle>{t("account-continue-title")}</DialogTitle>
        </DialogHeader>
        <DialogDescription>
          {t("account-continue-description")}
        </DialogDescription>
        <div className="flex flex-col gap-3">
          <Button disabled={busy || walletBusy} onClick={signInWithPasskey}>
            <KeyRound aria-hidden />
            {t("account-continue-passkey")}
          </Button>
          <Button
            variant="outline"
            isSecondary
            disabled={busy || walletBusy}
            onClick={() => {
              setError(null)
              setWalletStart((count) => count + 1)
            }}
          >
            <Wallet aria-hidden />
            {t("account-sign-in-wallet")}
          </Button>
        </div>
        {offerCreate && (
          <div
            role="status"
            className="flex flex-col gap-3 rounded-lg border bg-background-highlight p-4"
          >
            <p className="m-0">{t("account-passkey-missing")}</p>
            <Button
              variant="outline"
              disabled={busy}
              onClick={createWithPasskey}
            >
              <KeyRound aria-hidden />
              {t("account-create-passkey")}
            </Button>
          </div>
        )}
        {error && (
          <p role="alert" className="text-error dark:text-red-400">
            {error}
          </p>
        )}
      </DialogContent>
      {open && (
        <WalletSign
          mode="sign-in"
          start={walletStart}
          onConnect={() => setHidden(true)}
          onCancel={() => setHidden(false)}
          onPending={setWalletBusy}
          onDone={() => run(async () => {})}
          onError={(message) => {
            setHidden(false)
            setError(message)
          }}
        />
      )}
    </Dialog>
  )
}

export default SignInDialog
