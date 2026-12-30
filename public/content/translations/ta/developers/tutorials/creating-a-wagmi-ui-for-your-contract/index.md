---
title: "உங்கள் ஒப்பந்தத்திற்கான பயனர் இடைமுகத்தை உருவாக்குதல்"
description: "TypeScript, React, Vite மற்றும் Wagmi போன்ற நவீன கூறுகளைப் பயன்படுத்தி, நவீனமான, ஆனால் எளிமையான பயனர் இடைமுகத்தை நாங்கள் ஆராய்வோம். மேலும், பயனர் இடைமுகத்துடன் பணப்பையை எவ்வாறு இணைப்பது, தகவலைப் படிக்க ஸ்மார்ட் ஒப்பந்தத்தை அழைப்பது, ஸ்மார்ட் ஒப்பந்தத்திற்கு பரிவர்த்தனையை அனுப்புவது மற்றும் மாற்றங்களைக் கண்டறிய ஸ்மார்ட் ஒப்பந்தத்திலிருந்து நிகழ்வுகளைக் கண்காணிப்பது எப்படி என்பதைக் கற்றுக்கொள்வோம்."
author: "ஓரி பொமரன்ட்ஸ்"
tags:
  - typescript
  - react
  - vite
  - wagmi
  - முன்பக்கம்
skill: beginner
breadcrumb: "WAGMI உடன் UI"
published: 2023-11-01
lang: ta
sidebarDepth: 3
---

எத்திரியம் சுற்றுச்சூழல் அமைப்பில் நமக்குத் தேவையான ஒரு அம்சத்தை நீங்கள் கண்டறிந்துள்ளீர்கள். அதைச் செயல்படுத்துவதற்கான ஸ்மார்ட் ஒப்பந்தங்களை நீங்கள் எழுதியுள்ளீர்கள், மேலும் புறச்சங்கிலியில் இயங்கும் சில தொடர்புடைய குறியீடுகளையும் எழுதியிருக்கலாம். இது மிகவும் சிறப்பானது! துரதிர்ஷ்டவசமாக, பயனர் இடைமுகம் இல்லாமல் உங்களுக்கு எந்தப் பயனர்களும் கிடைக்கப் போவதில்லை, மேலும் நீங்கள் கடைசியாக ஒரு வலைத்தளத்தை எழுதியபோது மக்கள் டயல்-அப் மோடம்களைப் பயன்படுத்தினர் மற்றும் JavaScript புதியதாக இருந்தது.

இந்தக் கட்டுரை உங்களுக்கானது. உங்களுக்கு நிரலாக்கம் தெரியும் என்றும், ஒருவேளை கொஞ்சம் JavaScript மற்றும் HTML தெரிந்திருக்கலாம் என்றும் நான் கருதுகிறேன், ஆனால் உங்கள் பயனர் இடைமுகத் திறன்கள் துருப்பிடித்தவை மற்றும் காலாவதியானவை. தற்போதைய நாட்களில் இது எவ்வாறு செய்யப்படுகிறது என்பதை நீங்கள் காண, ஒரு எளிய நவீன செயலியை நாம் ஒன்றாகப் பார்ப்போம்.

## இது ஏன் முக்கியமானது {#why-important}

கோட்பாட்டளவில், உங்கள் ஒப்பந்தங்களுடன் தொடர்புகொள்ள மக்கள் [Etherscan](https://sepolia.etherscan.io/address/0xC87506C66c7896366b9E988FE0aA5B6dDE77CFfA#readContract) அல்லது [Blockscout](https://eth-sepolia.blockscout.com/address/0xC87506C66c7896366b9E988FE0aA5B6dDE77CFfA?tab=read_write_contract) ஐப் பயன்படுத்தும்படி நீங்கள் செய்யலாம். அனுபவம் வாய்ந்த எத்திரியம் பயனர்களுக்கு இது சிறந்தது. ஆனால் நாங்கள் [இன்னொரு பில்லியன் மக்களுக்கு](https://blog.ethereum.org/2021/05/07/ethereum-for-the-next-billion) சேவை செய்ய முயற்சிக்கிறோம். சிறந்த பயனர் அனுபவம் இல்லாமல் இது நடக்காது, மேலும் ஒரு நட்புரீதியான பயனர் இடைமுகம் அதில் ஒரு பெரிய பகுதியாகும்.

## Greeter செயலி {#greeter-app}

நவீன UI எவ்வாறு செயல்படுகிறது என்பதற்குப் பின்னால் நிறைய கோட்பாடுகள் உள்ளன, மேலும் [அதை விளக்கும்](https://wagmi.sh/core/getting-started) [பல நல்ல தளங்கள்](https://react.dev/learn/thinking-in-react) உள்ளன. அந்தத் தளங்கள் செய்த சிறந்த வேலையைத் திரும்பச் செய்வதற்குப் பதிலாக, நீங்கள் செய்து கற்பதையே விரும்புவீர்கள் என்று கருதி, நீங்கள் விளையாடக்கூடிய ஒரு செயலியுடன் தொடங்கப் போகிறேன். காரியங்களைச் செய்து முடிக்க உங்களுக்கு இன்னும் கோட்பாடு தேவை, அதை நாம் பார்ப்போம் - நாம் மூலக் கோப்பு வாரியாகச் சென்று, அவற்றைப் பார்க்கும்போது விஷயங்களை விவாதிப்போம்.

### நிறுவல் {#installation}

1. இந்தச் செயலி [Sepolia](https://sepolia.dev/) சோதனைப் பிணையத்தைப் பயன்படுத்துகிறது. தேவைப்பட்டால், [Sepolia சோதனை ETH-ஐப் பெறுங்கள்](/developers/docs/networks/#sepolia) மற்றும் [உங்கள் பணப்பையில் Sepolia-ஐச் சேர்க்கவும்](https://chainlist.org/chain/11155111).

2. GitHub களஞ்சியத்தை குளோன் செய்து தேவையான தொகுப்புகளை நிறுவவும்.

   ```sh
   git clone https://github.com/qbzzt/260301-modern-ui-web3.git
   cd 260301-modern-ui-web3
   npm install
   ```

3. இந்தச் செயலி இலவச அணுகல் புள்ளிகளைப் பயன்படுத்துகிறது, இதில் செயல்திறன் வரம்புகள் உள்ளன. நீங்கள் [சேவையாக கணு (Node as a service)](/developers/docs/nodes-and-clients/nodes-as-a-service/) வழங்குநரைப் பயன்படுத்த விரும்பினால், [`src/wagmi.ts`](#wagmi-ts) இல் உள்ள URLகளை மாற்றவும்.

4. செயலியைத் தொடங்கவும்.

   ```sh
   npm run dev
   ```

5. செயலி காட்டும் URL-க்குச் செல்லவும். பெரும்பாலான சந்தர்ப்பங்களில், அது [http://localhost:5173/](http://localhost:5173/) ஆக இருக்கும்.

   களஞ்சியத்தின் `package.json` ஒவ்வொரு தொகுப்பின் `latest` பதிப்பைக் கேட்கிறது, எனவே `npm install` தற்போதைய பதிப்பைப் பெறுகிறது. இந்த வழிகாட்டி wagmi 3.7.9, viem 2.57.8, React 19.3.1, Vite 8.3.5 மற்றும் TypeScript 7.0.2 ஆகியவற்றுடன் சோதிக்கப்பட்டது (Vite 8-க்கு Node.js 20.19 அல்லது 22.12 அல்லது அதற்குப் பிந்தைய பதிப்பு தேவை). இந்தப் பதிப்புகளுடன் `npm run dev` வேலை செய்கிறது, ஆனால் `npm run build` (இது முதலில் `tsc` ஐ இயக்குகிறது) களஞ்சியக் குறியீட்டில் வகை பிழைகளைப் புகாரளிக்கிறது. இந்த வழிகாட்டியில் உள்ள குறியீடு ஏற்கனவே திருத்தங்களை உள்ளடக்கியுள்ளது. அவற்றை உங்கள் குளோனில் பயன்படுத்த:

   - `src/App.tsx` இல், `onClick={disconnect}` ஐ `onClick={() => disconnect()}` ஆக மாற்றவும்.
   - `src/Greeter.tsx` இல், [`Greeter.tsx` வழிகாட்டியில்](#greeter-tsx) காட்டப்பட்டுள்ள மாற்றங்களைச் செய்யவும்: `useAccount` ஐ `useConnection` ஆக மாற்றவும், `abitype` இலிருந்து `AddressType` ஐ இறக்குமதி செய்வதற்குப் பதிலாக `viem` இலிருந்து `Address` ஐ இறக்குமதி செய்யவும், ABI-க்குப் பிறகு `as const` ஐச் சேர்க்கவும், மேலும் `greeterAddr`, `onLogs`, `greetingChange` மற்றும் `simulation.data!.request` ஆகியவற்றில் மாற்றங்களைப் பயன்படுத்தவும்.
   - `src/wagmi.ts` இல், பயன்படுத்தப்படாத `webSocket` மற்றும் `fallback` இறக்குமதிகளை அகற்றவும்.

6. Hardhat-இன் Greeter-இன் மாற்றியமைக்கப்பட்ட பதிப்பான ஒப்பந்த மூலக் குறியீட்டை [ஒரு தொகுதிச்சங்கிலி எக்ஸ்ப்ளோரரில்](https://eth-sepolia.blockscout.com/address/0xC87506C66c7896366b9E988FE0aA5B6dDE77CFfA?tab=contract_code) நீங்கள் பார்க்கலாம்.

### கோப்பு வழிகாட்டி {#file-walk-through}

#### `index.html` {#index-html}

ஸ்கிரிப்ட் கோப்பை இறக்குமதி செய்யும் இந்த வரியைத் தவிர, இந்தக் கோப்பு ஒரு நிலையான HTML பாய்லர்பிளேட் ஆகும்.

```html
<script type="module" src="/src/main.tsx"></script>
```

#### `src/main.tsx` {#main-tsx}

கோப்பு நீட்டிப்பு இது [TypeScript](https://www.typescriptlang.org/) இல் எழுதப்பட்ட ஒரு [React கூறு](https://www.w3schools.com/react/react_components.asp) என்பதைக் குறிக்கிறது, இது [வகை சரிபார்ப்பை (type checking)](https://en.wikipedia.org/wiki/Type_system#Type_checking) ஆதரிக்கும் JavaScript-இன் நீட்டிப்பாகும். TypeScript ஆனது JavaScript ஆக தொகுக்கப்படுகிறது, எனவே நாம் அதை கிளையன்ட் பக்கத்தில் பயன்படுத்தலாம்.

உங்களுக்கு ஆர்வமிருந்தால் இந்தக் கோப்பு பெரும்பாலும் விளக்கப்பட்டுள்ளது. வழக்கமாக நீங்கள் இந்தக் கோப்பை மாற்றியமைக்க மாட்டீர்கள், ஆனால் [`src/App.tsx`](#app-tsx) மற்றும் அது இறக்குமதி செய்யும் கோப்புகளை மாற்றுவீர்கள்.

```tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { WagmiProvider } from 'wagmi'
```

நமக்குத் தேவையான நிரலகக் குறியீட்டை இறக்குமதி செய்யவும்.

```tsx
import App from './App.tsx'
```

செயலியைச் செயல்படுத்தும் React கூறினை இறக்குமதி செய்யவும் (கீழே காண்க).

```tsx
import { config } from './wagmi.ts'
```

தொகுதிச்சங்கிலி உள்ளமைவை உள்ளடக்கிய [Wagmi](https://wagmi.sh/) உள்ளமைவை இறக்குமதி செய்யவும்.

```tsx
const queryClient = new QueryClient()
```

[React Query-இன்](https://tanstack.com/query/latest/docs/framework/react/overview) தற்காலிக சேமிப்பு மேலாளரின் (cache manager) புதிய நிகழ்வை உருவாக்குகிறது. இந்தப் பொருள் பின்வருவனவற்றைச் சேமிக்கும்:

- தற்காலிகமாக சேமிக்கப்பட்ட RPC அழைப்புகள்
- ஒப்பந்த வாசிப்புகள்
- பின்னணி மறுபெறுதல் நிலை (Background refetching state)

Wagmi v3 உள்நாட்டில் React Query-ஐப் பயன்படுத்துவதால் நமக்கு தற்காலிக சேமிப்பு மேலாளர் தேவை.

```tsx
ReactDOM.createRoot(document.getElementById('root')!).render(
```

ரூட் React கூறினை உருவாக்கவும். `render` க்கான அளவுரு [JSX](https://www.w3schools.com/react/react_jsx.asp) ஆகும், இது HTML மற்றும் JavaScript/TypeScript இரண்டையும் பயன்படுத்தும் ஒரு நீட்டிப்பு மொழியாகும். இங்குள்ள ஆச்சரியக்குறி TypeScript கூறிற்குச் சொல்கிறது: "`document.getElementById('root')` என்பது `ReactDOM.createRoot` க்கு சரியான அளவுருவாக இருக்கும் என்று உங்களுக்குத் தெரியாது, ஆனால் கவலைப்பட வேண்டாம் - நான் டெவலப்பர், அது இருக்கும் என்று நான் உங்களுக்குச் சொல்கிறேன்".

```tsx
  <React.StrictMode>
```

செயலி [ஒரு `React.StrictMode` கூறின்](https://react.dev/reference/react/StrictMode) உள்ளே செல்கிறது. இந்தக் கூறு கூடுதல் பிழைத்திருத்தச் சரிபார்ப்புகளைச் செருகுமாறு React நிரலகத்திற்குச் சொல்கிறது, இது மேம்பாட்டின் போது பயனுள்ளதாக இருக்கும்.

```tsx
    <WagmiProvider config={config}>
```

செயலி [ஒரு `WagmiProvider` கூறின்](https://wagmi.sh/react/api/WagmiProvider) உள்ளேயும் உள்ளது. [Wagmi (நாம் அதை உருவாக்கப் போகிறோம்) நிரலகம்](https://wagmi.sh/) ஒரு எத்திரியம் பரவலாக்கப்பட்ட செயலியை எழுதுவதற்காக React UI வரையறைகளை [Viem நிரலகத்துடன்](https://viem.sh/) இணைக்கிறது.

```tsx
      <QueryClientProvider client={queryClient}>
```

இறுதியாக, எந்தவொரு செயலி கூறும் தற்காலிகமாக சேமிக்கப்பட்ட வினவல்களைப் பயன்படுத்தும் வகையில் ஒரு React Query வழங்குநரைச் சேர்க்கவும்.

```tsx
        <App />
```

இப்போது நாம் செயலிக்கான கூறினைக் கொண்டிருக்கலாம், இது உண்மையில் UI-ஐச் செயல்படுத்துகிறது. கூறின் முடிவில் உள்ள `/>` XML தரநிலையின்படி, இந்தக் கூறின் உள்ளே எந்த வரையறைகளும் இல்லை என்பதை React-க்குச் சொல்கிறது.

```tsx
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>,
)
```

நிச்சயமாக, நாம் மற்ற கூறுகளை மூட வேண்டும்.

#### `src/App.tsx` {#app-tsx}

```tsx
import {
  useConnect,
  useConnection,
  useDisconnect,
  useSwitchChain
} from 'wagmi'

import { useEffect } from 'react'
import { Greeter } from './Greeter'
```

நமக்குத் தேவையான நிரலகங்களையும், [`Greeter` கூறினையும்](#greeter-tsx) இறக்குமதி செய்யவும்.

```tsx
const SEPOLIA_CHAIN_ID = 11155111
```

Sepolia சங்கிலி ID.

```
function App() {
```

ஒரு React கூறினை உருவாக்குவதற்கான நிலையான வழி இதுதான்: அது ரெண்டர் செய்யப்பட வேண்டிய போதெல்லாம் அழைக்கப்படும் ஒரு சார்பினை (function) வரையறுக்கவும். இந்தச் சார்பு பொதுவாக TypeScript அல்லது JavaScript குறியீட்டைக் கொண்டிருக்கும், அதைத் தொடர்ந்து JSX குறியீட்டை வழங்கும் `return` அறிக்கை இருக்கும்.

```tsx
  const connection = useConnection()
```

முகவரி மற்றும் `chainId` போன்ற தற்போதைய இணைப்பு தொடர்பான தகவல்களைப் பெற [`useConnection`](https://wagmi.sh/react/api/hooks/useConnection) ஐப் பயன்படுத்தவும்.

வழக்கப்படி, React-இல் `use...` என்று அழைக்கப்படும் சார்புகள் [ஹூக்குகள் (hooks)](https://www.w3schools.com/react/react_hooks.asp) ஆகும். இந்தச் சார்புகள் கூறிற்குத் தரவை மட்டும் வழங்குவதில்லை; அந்தத் தரவு மாறும்போது அது மீண்டும் ரெண்டர் செய்யப்படுவதையும் (கூறு சார்பு மீண்டும் செயல்படுத்தப்பட்டு, அதன் வெளியீடு HTML-இல் முந்தையதை மாற்றுகிறது) உறுதி செய்கின்றன.

```tsx
  const { connectors, connect, status, error } = useConnect()
```

பணப்பை இணைப்பு பற்றிய தகவல்களைப் பெற [`useConnect`](https://wagmi.sh/react/api/hooks/useConnect) ஐப் பயன்படுத்தவும்.

```tsx
  const { disconnect } = useDisconnect()
```

[இந்த ஹூக்](https://wagmi.sh/react/api/hooks/useDisconnect) பணப்பையிலிருந்து துண்டிப்பதற்கான சார்பினை நமக்கு வழங்குகிறது.

```tsx
  const { switchChain } = useSwitchChain()
```

[இந்த ஹூக்](https://wagmi.sh/react/api/hooks/useSwitchChain) சங்கிலிகளை மாற்ற அனுமதிக்கிறது.

```tsx
  useEffect(() => {
```

React ஹூக் [`useEffect`](https://react.dev/reference/react/useEffect) ஒரு வெளிப்புற அமைப்பை ஒத்திசைக்க ஒரு மாறியின் மதிப்பு மாறும் போதெல்லாம் ஒரு சார்பினை இயக்க உங்களை அனுமதிக்கிறது.

```tsx
    if (connection.status === 'connected' &&
        connection.chainId !== SEPOLIA_CHAIN_ID
    ) {
      switchChain({ chainId: SEPOLIA_CHAIN_ID })
    }
```

நாம் இணைக்கப்பட்டிருந்து, ஆனால் Sepolia தொகுதிச்சங்கிலியுடன் இணைக்கப்படவில்லை என்றால், Sepolia-க்கு மாறவும்.

```tsx
  }, [connection.status, connection.chainId])
```

இணைப்பு நிலை அல்லது இணைப்பு chainId மாறும் ஒவ்வொரு முறையும் சார்பினை மீண்டும் இயக்கவும்.

```tsx
  return (
    <>
```

ஒரு React கூறின் JSX _கண்டிப்பாக_ ஒரு ஒற்றை HTML கூறினை வழங்க வேண்டும். நம்மிடம் பல கூறுகள் இருக்கும்போது, அவை அனைத்தையும் மடிக்க ஒரு கொள்கலன் தேவையில்லை என்றால், அவற்றை ஒரு ஒற்றைக் கூறாக இணைக்க வெற்று கூறினை (`<> ... </>`) பயன்படுத்துகிறோம்.

```tsx
      <h2>Connection</h2>
      <div>
        status: {connection.status}
        <br />
        addresses: {JSON.stringify(connection.addresses)}
        <br />
        chainId: {connection.chainId}
      </div>
```

தற்போதைய இணைப்பு பற்றிய தகவல்களை வழங்கவும். JSX-க்குள், `{<expression>}` என்பது கோவையை JavaScript ஆக மதிப்பிடுவதைக் குறிக்கிறது.

```tsx
      {connection.status === 'connected' && (
```

`{<condition> && <value>}` என்ற தொடரியல் "நிபந்தனை `true` ஆக இருந்தால், மதிப்பிற்கு மதிப்பிடவும்; இல்லையென்றால், `false` க்கு மதிப்பிடவும்" என்று பொருள்படும்.

JSX-க்குள் if அறிக்கைகளை வைப்பதற்கான நிலையான வழி இதுதான்.

```tsx
        <div>
          <Greeter />
          <hr />
```

JSX ஆனது HTML-ஐ விடக் கடுமையான XML தரநிலையைப் பின்பற்றுகிறது. ஒரு குறிச்சொல்லுக்கு (tag) தொடர்புடைய முடிவு குறிச்சொல் இல்லையென்றால், அதை முடிக்க அதன் முடிவில் _கண்டிப்பாக_ ஒரு சாய்வுக்கோடு (`/`) இருக்க வேண்டும்.

இங்கே நம்மிடம் அதுபோன்ற இரண்டு குறிச்சொற்கள் உள்ளன, `<Greeter />` (இது உண்மையில் ஒப்பந்தத்துடன் பேசும் HTML குறியீட்டைக் கொண்டுள்ளது) மற்றும் [ஒரு கிடைமட்டக் கோட்டிற்கான `<hr />`](https://www.w3schools.com/tags/tag_hr.asp).

```tsx
          <button type="button" onClick={() => disconnect()}>
            Disconnect
          </button>
        </div>
      )}
```

பயனர் இந்தப் பொத்தானைக் கிளிக் செய்தால், `disconnect` சார்பினை அழைக்கவும். நாம் அதை ஒரு அம்புச் சார்பிற்குள் (arrow function) மடிக்கிறோம், ஏனெனில் இல்லையெனில் `onClick` கிளிக் நிகழ்வை `disconnect` க்கு அதன் அளவுருவாக அனுப்பும்.

```tsx
      {connection.status !== 'connected' && (
```

நாம் இணைக்கப்பட<em>வில்லை</em> என்றால், பணப்பையுடன் இணைக்கத் தேவையான விருப்பங்களைக் காட்டவும்.

```tsx
        <div>
          <h2>Connect</h2>
          {connectors.map((connector) => (
```

`connectors` இல் நம்மிடம் இணைப்பிகளின் பட்டியல் உள்ளது. அதைக் காண்பிப்பதற்கான JSX பொத்தான்களின் பட்டியலாக மாற்ற [`map`](https://www.w3schools.com/jsref/jsref_map.asp) ஐப் பயன்படுத்துகிறோம்.

```tsx
            <button
              key={connector.uid}
```

JSX-இல் "உடன்பிறப்பு" குறிச்சொற்கள் (ஒரே பெற்றோரிலிருந்து வரும் குறிச்சொற்கள்) வெவ்வேறு அடையாளங்காட்டிகளைக் கொண்டிருப்பது அவசியமாகும்.

```tsx
              onClick={() => connect({ connector })}
              type="button"
            >
              {connector.name}
            </button>
          ))}
```

இணைப்பி பொத்தான்கள்.

```tsx
          <div>{status}</div>
          <div>{error?.message}</div>
        </div>
      )}
```

கூடுதல் தகவல்களை வழங்கவும். `<variable>?.<field>` என்ற கோவைத் தொடரியல் JavaScript-க்கு மாறி வரையறுக்கப்பட்டிருந்தால், அந்தப் புலத்திற்கு மதிப்பிடுமாறு கூறுகிறது. மாறி வரையறுக்கப்படவில்லை என்றால், இந்தக் கோவை `undefined` க்கு மதிப்பிடப்படும்.

`error.message` என்ற கோவை, பிழை இல்லாதபோது, ஒரு விதிவிலக்கை (exception) எழுப்பும். `error?.message` ஐப் பயன்படுத்துவது இந்தச் சிக்கலைத் தவிர்க்க அனுமதிக்கிறது.

#### `src/Greeter.tsx` {#greeter-tsx}

இந்தக் கோப்பு பெரும்பாலான UI செயல்பாடுகளைக் கொண்டுள்ளது. இது பொதுவாகப் பல கோப்புகளில் இருக்கும் வரையறைகளை உள்ளடக்கியது, ஆனால் இது ஒரு வழிகாட்டி என்பதால், நிரல் செயல்திறன் அல்லது பராமரிப்பின் எளிமையை விட, முதல் முறை புரிந்துகொள்வதற்கு எளிதாக இருக்கும் வகையில் உகந்ததாக்கப்பட்டுள்ளது.

```tsx
import {
          useState,
          useEffect,
       } from 'react'
import {  useChainId,
          useConnection,
          useReadContract,
          useWriteContract,
          useWatchContractEvent,
          useSimulateContract
       } from 'wagmi'
```

நாம் இந்த நிரலகச் சார்புகளைப் பயன்படுத்துகிறோம். மீண்டும், அவை எங்குப் பயன்படுத்தப்படுகின்றன என்பது கீழே விளக்கப்பட்டுள்ளது.

```tsx
import type { Address } from 'viem'
```

[Viem நிரலகம்](https://viem.sh/) [`Address`](https://viem.sh/docs/glossary/types#address) போன்ற பல்வேறு எத்திரியம் தரவு வகைகளுக்கான TypeScript வரையறைகளை நமக்கு வழங்குகிறது.

```tsx
let greeterABI = [
  { "type": "function", "name": "greet", ... },
  { "type": "function", "name": "setGreeting", ... },
  { "type": "event", "name": "SetGreeting", ... },
] as const   // greeterABI
```

`Greeter` ஒப்பந்தத்திற்கான ABI.
நீங்கள் ஒப்பந்தங்களையும் UI-ஐயும் ஒரே நேரத்தில் உருவாக்கினால், பொதுவாக அவற்றை ஒரே களஞ்சியத்தில் வைத்து, Solidity கம்பைலரால் உருவாக்கப்பட்ட ABI-ஐ உங்கள் செயலியில் ஒரு கோப்பாகப் பயன்படுத்துவீர்கள். இருப்பினும், ஒப்பந்தம் ஏற்கனவே உருவாக்கப்பட்டுவிட்டதாலும், அது மாறாது என்பதாலும் இது இங்கே தேவையில்லை.

இது ஒரு _உண்மையான_ மாறிலி (constant) என்று TypeScript-க்குச் சொல்ல [`as const`](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-3-4.html#const-assertions) ஐப் பயன்படுத்துகிறோம். பொதுவாக, நீங்கள் JavaScript-இல் `const x = {"a": 1}` என்று குறிப்பிடும்போது, `x` இல் உள்ள மதிப்பை மாற்றலாம், ஆனால் அதற்கு நீங்கள் ஒதுக்க (assign) முடியாது.

```tsx
type AddressPerBlockchainType = {
  [key: number]: Address
}
```

TypeScript வலுவாக தட்டச்சு செய்யப்பட்டது (strongly typed). வெவ்வேறு சங்கிலிகளில் `Greeter` ஒப்பந்தம் எங்குப் பயன்படுத்தப்படுகிறது என்பதைக் குறிப்பிட இந்த வரையறையைப் பயன்படுத்துகிறோம். திறவுகோல் ஒரு எண் (chainId), மற்றும் மதிப்பு ஒரு `Address` ஆகும்.

```tsx
const contractAddrs : AddressPerBlockchainType = {
  // Sepolia
    11155111: '0xC87506C66c7896366b9E988FE0aA5B6dDE77CFfA'
}
```

[Sepolia](https://eth-sepolia.blockscout.com/address/0xC87506C66c7896366b9E988FE0aA5B6dDE77CFfA?tab=contract) இல் உள்ள ஒப்பந்தத்தின் முகவரி.

##### `Timer` கூறு {#timer-component}

`Timer` கூறு ஒரு குறிப்பிட்ட நேரத்திலிருந்து எத்தனை வினாடிகள் ஆகின்றன என்பதைக் காட்டுகிறது. பயன்பாட்டினைப் பொறுத்தவரை இது முக்கியமானது. பயனர்கள் ஏதாவது செய்யும்போது, அவர்கள் உடனடி எதிர்வினையை எதிர்பார்க்கிறார்கள். தொகுதிச்சங்கிலிகளில், ஒரு பரிவர்த்தனை ஒரு தொகுதியில் வைக்கப்படும் வரை எதுவும் நடக்காது என்பதால் இது பெரும்பாலும் சாத்தியமற்றது. பயனர் செயலைச் செய்து எவ்வளவு நேரம் ஆகிறது என்பதைக் காட்டுவது ஒரு தீர்வாகும், எனவே தேவைப்படும் நேரம் நியாயமானதா என்பதைப் பயனர் தீர்மானிக்க முடியும்.

```tsx
type TimerProps = {
  lastUpdate: Date
}
```

`Timer` கூறு ஒரு அளவுருவை எடுத்துக்கொள்கிறது, `lastUpdate`, இது கடைசிச் செயலின் நேரமாகும்.

```tsx
const Timer = ({ lastUpdate }: TimerProps) => {
  const [_, setNow] = useState(new Date())
```

கூறு சரியாக வேலை செய்ய நாம் நிலையைக் (கூறுடன் இணைக்கப்பட்ட ஒரு மாறி) கொண்டிருக்க வேண்டும் மற்றும் அதைப் புதுப்பிக்க வேண்டும். ஆனால் நாம் அதை ஒருபோதும் படிக்க வேண்டியதில்லை, எனவே ஒரு மாறியை உருவாக்க மெனக்கெட வேண்டாம்.

```tsx
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])
```

[`setInterval`](https://www.w3schools.com/jsref/met_win_setinterval.asp) சார்பு ஒரு சார்பை அவ்வப்போது இயங்குமாறு திட்டமிட அனுமதிக்கிறது. இந்த நிலையில், ஒவ்வொரு வினாடியும். நிலையைப் புதுப்பிக்க சார்பு `setNow` ஐ அழைக்கிறது, எனவே `Timer` கூறு மீண்டும் ரெண்டர் செய்யப்படும். கூறு ரெண்டர் செய்யப்படும் ஒவ்வொரு முறையும் நடப்பதற்குப் பதிலாக, ஒரு முறை மட்டுமே நடக்கும்படி இதை ஒரு வெற்று சார்புப் பட்டியலுடன் (dependency list) [`useEffect`](https://react.dev/reference/react/useEffect) க்குள் மடிக்கிறோம்.

```tsx
  const secondsSinceUpdate = Math.floor(
    (Date.now() - lastUpdate.getTime()) / 1000
  )

  return (
    <span>{secondsSinceUpdate} seconds ago</span>
  )
}
```

கடைசிப் புதுப்பிப்பிலிருந்து எத்தனை வினாடிகள் ஆகின்றன என்பதைக் கணக்கிட்டு அதை வழங்கவும்.

##### `Greeter` கூறு {#greeter-component}

```tsx
const Greeter = () => {
```

இறுதியாக, நாம் கூறினை வரையறுக்கிறோம்.

```tsx
  const chainId = useChainId()
  const account = useConnection()
```

நாம் பயன்படுத்தும் சங்கிலி மற்றும் கணக்கு பற்றிய தகவல்கள், [Wagmi](https://wagmi.sh/) ([`useChainId`](https://wagmi.sh/react/api/hooks/useChainId) மற்றும் [`useConnection`](https://wagmi.sh/react/api/hooks/useConnection)) மூலம் வழங்கப்படுகிறது. இது ஒரு ஹூக் (`use...`) என்பதால், இந்தத் தகவல் மாறும் போதெல்லாம் கூறு மீண்டும் ரெண்டர் செய்யப்படுகிறது.

```tsx
  const greeterAddr: Address | undefined = contractAddrs[chainId]
```

Greeter ஒப்பந்தத்தின் முகவரி, அந்த ஒப்பந்தம் இல்லாத சங்கிலியில் நாம் இருந்தால் அது `undefined` ஆக இருக்கும்.

```tsx
  const readResults = useReadContract({
    address: greeterAddr,
    abi: greeterABI,
    functionName: "greet", // செயலுருபுகள் இல்லை
  })
```

[`useReadContract` ஹூக்](https://wagmi.sh/react/api/hooks/useReadContract) [ஒப்பந்தத்தின்](https://eth-sepolia.blockscout.com/address/0xC87506C66c7896366b9E988FE0aA5B6dDE77CFfA?tab=contract) `greet` சார்பினை அழைக்கிறது.

```tsx
  const [ currentGreeting, setCurrentGreeting ] = 
    useState("Please wait while we fetch the greeting from the blockchain...")
  const [ newGreeting, setNewGreeting ] = useState("")
```

React-இன் [`useState` ஹூக்](https://www.w3schools.com/react/react_usestate.asp) ஒரு நிலை மாறியைக் குறிப்பிட அனுமதிக்கிறது, அதன் மதிப்பு கூறின் ஒரு ரெண்டரிங்கிலிருந்து மற்றொன்றுக்குத் தொடர்கிறது. ஆரம்ப மதிப்பு அளவுருவாகும், இந்த நிலையில் இது வெற்று சரமாகும் (empty string).

`useState` ஹூக் இரண்டு மதிப்புகளைக் கொண்ட ஒரு பட்டியலை வழங்குகிறது:

1. நிலை மாறியின் தற்போதைய மதிப்பு.
2. தேவைப்படும்போது நிலை மாறியை மாற்றுவதற்கான ஒரு சார்பு. இது ஒரு ஹூக் என்பதால், அது அழைக்கப்படும் ஒவ்வொரு முறையும் கூறு மீண்டும் ரெண்டர் செய்யப்படுகிறது.

இந்த நிலையில், பயனர் அமைக்க விரும்பும் புதிய வாழ்த்துக்காக ஒரு நிலை மாறியைப் பயன்படுத்துகிறோம்.

```tsx
  const [ lastSetterAddress, setLastSetterAddress ] = useState("")
```

பல பயனர்கள் ஒரே நேரத்தில் ஒரே ஒப்பந்தத்தைப் பயன்படுத்தினால், அவர்கள் ஒருவருக்கொருவர் வாழ்த்துகளை மேலெழுதலாம். இது பயனர்களுக்குச் செயலி சரியாகச் செயல்படவில்லை என்பது போல் தோன்றும். கடைசியாக வாழ்த்தை அமைத்தது யார் என்பதைச் செயலி காட்டினால், அது வேறு யாரோ என்பதைப் பயனர் அறிந்துகொள்வார், மேலும் செயலி சரியாகச் செயல்படுகிறது என்பதையும் புரிந்துகொள்வார்.

```tsx
  const [ status, setStatus ] = useState("")
  const [ statusTime, setStatusTime ] = useState(new Date())
```

பயனர்கள் தங்கள் செயல்கள் உடனடி விளைவைக் கொண்டிருப்பதைக் காண விரும்புகிறார்கள். இருப்பினும், ஒரு தொகுதிச்சங்கிலியில், இது அவ்வாறு இல்லை. இந்த நிலை மாறிகள் பயனர்களுக்குக் குறைந்தபட்சம் ஏதேனும் ஒன்றைக் காண்பிக்க அனுமதிக்கின்றன, இதனால் அவர்களின் செயல்பாடு நடைபெற்றுக்கொண்டிருக்கிறது என்பதை அவர்கள் அறிந்துகொள்வார்கள்.

```tsx
  useEffect(() => {
    if (readResults.data) {
      setCurrentGreeting(readResults.data)
      setStatus("Greeting fetched from blockchain")
    }
  }, [readResults.data])
```

மேலே உள்ள `readResults` தரவை மாற்றி, அது தவறான மதிப்பிற்கு (உதாரணமாக, `undefined`) அமைக்கப்படவில்லை என்றால், தற்போதைய வாழ்த்தைத் தொகுதிச்சங்கிலியிலிருந்து படிக்கப்பட்டதாகப் புதுப்பிக்கவும். மேலும், நிலையைப் புதுப்பிக்கவும்.

```tsx
  useWatchContractEvent({
    address: greeterAddr,
    abi: greeterABI,
    eventName: 'SetGreeting',
    chainId,
```

`SetGreeting` நிகழ்வுகளைக் கவனிக்கவும்.

```tsx
    enabled: !!greeterAddr,
```

`!!<value>` என்பது மதிப்பு `false` ஆகவோ அல்லது `undefined`, `0` அல்லது வெற்று சரம் போன்ற தவறானதாக மதிப்பிடப்படும் மதிப்பாகவோ இருந்தால், ஒட்டுமொத்தக் கோவையும் `false` ஆக இருக்கும். வேறு எந்த மதிப்பிற்கும், இது `true` ஆக இருக்கும். இது மதிப்புகளை பூலியன்களாக மாற்றுவதற்கான ஒரு வழியாகும், ஏனெனில் `greeterAddr` இல்லை என்றால், நாம் நிகழ்வுகளைக் கவனிக்க விரும்பவில்லை.

```tsx
    onLogs: logs => {
      const greetingFromContract = logs[0].args.greeting ?? ""
      setCurrentGreeting(greetingFromContract)
      setLastSetterAddress(logs[0].args.sender ?? "")
      updateStatus("Greeting updated by event")
    },
  })
```

நாம் பதிவுகளைப் பார்க்கும்போது (ஒரு புதிய நிகழ்வைப் பார்க்கும்போது இது நிகழ்கிறது), வாழ்த்து மாற்றப்பட்டுள்ளது என்று அர்த்தம். அந்த நிலையில், நாம் `currentGreeting` மற்றும் `lastSetterAddress` ஐப் புதிய மதிப்புகளுக்குப் புதுப்பிக்கலாம். மேலும், நிலை காட்சியையும் புதுப்பிக்க விரும்புகிறோம்.

ABI `as const` என அறிவிக்கப்பட்டுள்ளதால், Wagmi-க்கு நிகழ்வுப் புலங்களின் வகைகள் தெரியும். ஒரு பதிவு அவற்றை உள்ளடக்காமல் இருக்கலாம் என்பதும் அதற்குத் தெரியும், எனவே அவற்றின் வகை `string | undefined` ஆகும். `??` ஆபரேட்டர் ([nullish coalescing](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)) `undefined` ஐ வெற்று சரத்துடன் மாற்றுகிறது.

```tsx
  const updateStatus = (newStatus: string) => {
    setStatus(newStatus)
    setStatusTime(new Date())
  }
```

நாம் நிலையைப் புதுப்பிக்கும்போது இரண்டு விஷயங்களைச் செய்ய விரும்புகிறோம்:

1. நிலை சரத்தைப் புதுப்பித்தல் (`status`)
2. கடைசியாக நிலையைப் புதுப்பித்த நேரத்தை (`statusTime`) தற்போதைய நேரத்திற்குப் புதுப்பித்தல்.

```tsx
  const greetingChange = (evt: React.ChangeEvent<HTMLInputElement>) =>
    setNewGreeting(evt.target.value)
```

புதிய வாழ்த்து உள்ளீட்டுப் புலத்தில் ஏற்படும் மாற்றங்களுக்கான நிகழ்வு கையாளுபவர் (event handler) இதுவாகும். `evt` அளவுரு என்பது `<input>` உறுப்பிலிருந்து வரும் ஒரு [மாற்ற நிகழ்வு](https://react.dev/reference/react-dom/components/input#controlling-an-input-with-a-state-variable) ஆகும். திட்டத்தின் `tsconfig.json` கடுமையான பயன்முறையை (strict mode) செயல்படுத்துகிறது, எனவே வகையைக் குறிப்பிட TypeScript நம்மைக் கோருகிறது.

```tsx
  const { writeContractAsync } = useWriteContract()
```

[the `useWriteContract` ஹூக்கிலிருந்து](https://wagmi.sh/react/api/hooks/useWriteContract) ஒரு ஒப்பந்தத்திற்கு எழுதுவதற்கான சார்பு. `writeContract` ஐப் போலல்லாமல், `writeContractAsync` ஒரு வாக்குறுதியை (promise) வழங்குகிறது, எனவே நாம் அதை `await` செய்து பரிவர்த்தனை அனுப்பப்படும்போது நிலையைப் புதுப்பிக்கலாம். (Wagmi 3-இல் இதே சார்பு `mutateAsync` ஆகவும் கிடைக்கிறது.)

```tsx
  const simulation = useSimulateContract({
    address: greeterAddr,
    abi: greeterABI,
    functionName: 'setGreeting',
    args: [newGreeting],
    account: account.address    
  })
```

கிளையன்ட் கண்ணோட்டத்தில் ஒரு தொகுதிச்சங்கிலி பரிவர்த்தனையைச் சமர்ப்பிப்பதற்கான செயல்முறை இதுவாகும்:

1. [`eth_estimateGas`](/developers/docs/apis/json-rpc/#eth-estimategas) ஐப் பயன்படுத்தித் தொகுதிச்சங்கிலியில் உள்ள ஒரு கணுவிற்குப் பரிவர்த்தனையை அனுப்பவும்.
2. கணுவிலிருந்து வரும் பதிலுக்காகக் காத்திருக்கவும்.
3. பதில் பெறப்பட்டதும், பணப்பை மூலம் பரிவர்த்தனையில் கையொப்பமிடுமாறு பயனரைக் கேட்கவும். கணுவின் பதில் பெறப்பட்ட பின்னரே இந்தப் படி _கண்டிப்பாக_ நிகழ வேண்டும், ஏனெனில் கையொப்பமிடுவதற்கு முன்பு பரிவர்த்தனையின் எரிவாயு செலவு பயனருக்குக் காட்டப்படும்.
4. பயனர் ஒப்புதல் அளிக்கும் வரை காத்திருக்கவும்.
5. பரிவர்த்தனையை மீண்டும் அனுப்பவும், இந்த முறை [`eth_sendRawTransaction`](/developers/docs/apis/json-rpc/#eth-sendrawtransaction) ஐப் பயன்படுத்தவும்.

படி 2-க்குக் குறிப்பிடத்தக்க அளவு நேரம் ஆகலாம், அந்த நேரத்தில் பயனர்கள் தங்கள் கட்டளை பயனர் இடைமுகத்தால் பெறப்பட்டதா என்றும், பரிவர்த்தனையில் கையொப்பமிடுமாறு ஏன் இன்னும் கேட்கப்படவில்லை என்றும் ஆச்சரியப்படலாம். இது ஒரு மோசமான பயனர் அனுபவத்தை (UX) உருவாக்குகிறது.

ஒரு அளவுரு மாறும் ஒவ்வொரு முறையும் `eth_estimateGas` ஐ அனுப்புவது ஒரு தீர்வாகும். பின்னர், பயனர் உண்மையில் பரிவர்த்தனையை அனுப்ப விரும்பும்போது (இந்த நிலையில் **Update greeting** ஐ அழுத்துவதன் மூலம்), எரிவாயு செலவு அறியப்படும், மேலும் பயனர் பணப்பைப் பக்கத்தை உடனடியாகப் பார்க்கலாம்.

```tsx
  return (
```

இப்போது நாம் இறுதியாக வழங்குவதற்கான உண்மையான HTML-ஐ உருவாக்கலாம்.

```tsx
    <>
      <h2>Greeter</h2>
      {currentGreeting}
```

தற்போதைய வாழ்த்தைக் காட்டவும்.

```tsx
      {lastSetterAddress && (
        <p>Last updated by {
          lastSetterAddress === account.address ? "you" : lastSetterAddress
        }</p>
      )}
```

கடைசியாக வாழ்த்தை அமைத்தது யார் என்று நமக்குத் தெரிந்தால், அந்தத் தகவலைக் காண்பிக்கவும். `Greeter` இந்தத் தகவலைக் கண்காணிக்காது, மேலும் நாம் `SetGreeting` நிகழ்வுகளுக்காகத் திரும்பிப் பார்க்க விரும்பவில்லை, எனவே நாம் இயங்கிக்கொண்டிருக்கும்போது வாழ்த்து மாற்றப்பட்டால் மட்டுமே அதைப் பெறுவோம்.

```tsx
      <hr />      
      <input type="text"
        value={newGreeting}
        onChange={greetingChange}
      />      
      <br />
```

பயனர் புதிய வாழ்த்தை அமைக்கக்கூடிய உள்ளீட்டு உரைப்புலம் இதுவாகும். பயனர் ஒரு விசையை அழுத்தும் ஒவ்வொரு முறையும், நாம் `greetingChange` ஐ அழைக்கிறோம், இது `setNewGreeting` ஐ அழைக்கிறது. `setNewGreeting` ஆனது `useState` இலிருந்து வருவதால், இது `Greeter` கூறினை மீண்டும் ரெண்டர் செய்யச் செய்கிறது. இதன் பொருள் என்னவென்றால்:

- புதிய வாழ்த்தின் மதிப்பை வைத்திருக்க நாம் `value` ஐக் குறிப்பிட வேண்டும், ஏனெனில் இல்லையெனில் அது மீண்டும் இயல்புநிலையான வெற்று சரமாக மாறிவிடும்.
- `newGreeting` மாறும் ஒவ்வொரு முறையும் `simulation` புதுப்பிக்கப்படுகிறது, அதாவது சரியான வாழ்த்துடன் ஒரு உருவகப்படுத்துதலைப் (simulation) பெறுவோம். எரிவாயு செலவு அழைப்புத் தரவின் அளவைப் பொறுத்தது என்பதாலும், அது சரத்தின் நீளத்தைப் பொறுத்தது என்பதாலும் இது பொருத்தமானதாக இருக்கலாம்.

```tsx
      <button disabled={!simulation.data}
```

பரிவர்த்தனையை அனுப்பத் தேவையான தகவல்கள் கிடைத்தவுடன் மட்டுமே பொத்தானைச் செயல்படுத்தவும்.

```tsx
        onClick={async () => {
          updateStatus("Please confirm in wallet...")
```

நிலையைப் புதுப்பிக்கவும். இந்த நேரத்தில், பயனர் பணப்பையில் உறுதிப்படுத்த வேண்டும்.

```tsx
          await writeContractAsync(simulation.data!.request)
          updateStatus("Transaction sent, waiting for greeting to change...")
        }}
      >
        Update greeting
      </button>

```

`simulation.data` இருக்கும்போது மட்டுமே பொத்தான் செயல்படுத்தப்படும், ஆனால் TypeScript-க்கு அது தெரியாது. ஆச்சரியக்குறி TypeScript-க்கு `simulation.data` இங்கே வரையறுக்கப்பட்டுள்ளது என்று கூறுகிறது.

பரிவர்த்தனை உண்மையில் அனுப்பப்பட்ட பின்னரே `writeContractAsync` திரும்பும். பரிவர்த்தனை தொகுதிச்சங்கிலியில் சேர்க்கப்படுவதற்கு எவ்வளவு நேரம் காத்திருக்கிறது என்பதைப் பயனருக்குக் காட்ட இது அனுமதிக்கிறது.

```tsx
      <h4>Status: {status}</h4>
      <p>Updated <Timer lastUpdate={statusTime} /> </p>
    </>
  )
}
```

நிலை மற்றும் அது புதுப்பிக்கப்பட்டு எவ்வளவு நேரம் ஆகிறது என்பதைக் காட்டவும்.

```
export {Greeter}
```

கூறினை ஏற்றுமதி செய்யவும்.

#### `src/wagmi.ts` {#wagmi-ts}

இறுதியாக, Wagmi தொடர்பான பல்வேறு வரையறைகள் `src/wagmi.ts` இல் உள்ளன. நான் இங்கே எல்லாவற்றையும் விளக்கப் போவதில்லை, ஏனென்றால் இதில் பெரும்பாலானவை பாய்லர்பிளேட் ஆகும், அவற்றை நீங்கள் மாற்ற வேண்டிய அவசியமில்லை.

```ts
import { http, createConfig } from 'wagmi'
import { sepolia } from 'wagmi/chains'
import { injected } from 'wagmi/connectors'

export const config = createConfig({
  chains: [sepolia],
```

Wagmi உள்ளமைவு இந்தச் செயலியால் ஆதரிக்கப்படும் சங்கிலிகளை உள்ளடக்கியது. [கிடைக்கக்கூடிய சங்கிலிகளின் பட்டியலை](https://wagmi.sh/core/api/chains) நீங்கள் பார்க்கலாம்.

```ts
  connectors: [
    injected(),
  ],
```

[இந்த இணைப்பி](https://wagmi.sh/core/api/connectors/injected) உலாவியில் நிறுவப்பட்ட பணப்பையுடன் பேச அனுமதிக்கிறது.

```ts
  transports: {
    [sepolia.id]: http()
```

Viem உடன் வரும் இயல்புநிலை HTTP இறுதிப்புள்ளி போதுமானது. நமக்கு வேறு URL தேவைப்பட்டால், நாம் `http("https:// hostname ")` அல்லது `webSocket("wss:// hostname ")` ஐப் பயன்படுத்தலாம்.

```ts
  },
  multiInjectedProviderDiscovery: false,
})
```

## மற்றொரு தொகுதிச்சங்கிலியைச் சேர்த்தல் {#add-blockchain}

இந்த நாட்களில் நிறைய [L2 அளவிடுதல் தீர்வுகள்](https://ethereum.org/layer-2/) உள்ளன, மேலும் Viem இன்னும் ஆதரிக்காத சிலவற்றை நீங்கள் ஆதரிக்க விரும்பலாம். அதைச் செய்ய, நீங்கள் `src/wagmi.ts` ஐ மாற்றியமைக்க வேண்டும். [Optimism Sepolia](https://chainlist.org/chain/11155420) ஐ எவ்வாறு சேர்ப்பது என்பதை இந்த வழிமுறைகள் விளக்குகின்றன.

1.  `src/wagmi.ts` ஐத் திருத்தவும்

    A. Viem இலிருந்து `defineChain` வகையை இறக்குமதி செய்யவும்.

          ```ts
          import { defineChain } from 'viem'
          ```

    B. பிணைய வரையறையைச் சேர்க்கவும். Optimism Sepolia-க்கு நீங்கள் இதைச் செய்ய வேண்டியதில்லை, [அது ஏற்கனவே `viem` இல் உள்ளது](https://github.com/wevm/viem/blob/main/src/chains/definitions/optimismSepolia.ts), ஆனால் இதன் மூலம் `viem` இல் இல்லாத ஒரு தொகுதிச்சங்கிலியை எவ்வாறு சேர்ப்பது என்பதை நீங்கள் கற்றுக்கொள்ளலாம்.

          ```ts
          const optimismSepolia = defineChain({
              id: 11_155_420,
              name: 'OP Sepolia',
              nativeCurrency: { name: 'Sepolia Ether', symbol: 'ETH', decimals: 18 },
              rpcUrls: {
                default: {
                  http: ['https://sepolia.optimism.io'],
                  webSocket: ['wss://optimism-sepolia.drpc.org'],
                },
              },
              blockExplorers: {
                default: {
                  name: 'Blockscout',
                  url: 'https://optimism-sepolia.blockscout.com',
                  apiUrl: 'https://optimism-sepolia.blockscout.com/api',
                }
              },
          })
          ```

    C. `createConfig` அழைப்பில் புதிய சங்கிலியைச் சேர்க்கவும்.

          ```ts
          export const config = createConfig({
            chains: [sepolia, optimismSepolia],
            connectors: [
              injected(),
            ],
            transports: {
              [optimismSepolia.id]: http(),
              [sepolia.id]: http()
            },
            multiInjectedProviderDiscovery: false,
          })
          ```

2.  Sepolia-க்குத் தானாக மாறுவதைக் கருத்துரைக்க (comment out) `src/App.tsx` ஐத் திருத்தவும். ஒரு தயாரிப்பு அமைப்பில், நீங்கள் ஆதரிக்கும் ஒவ்வொரு தொகுதிச்சங்கிலிகளுக்கான இணைப்புகளுடன் கூடிய பொத்தான்களை நீங்கள் காட்டலாம்.

    ```ts
    /*
    useEffect(() => {
      if (connection.status === 'connected' &&
          connection.chainId !== SEPOLIA_CHAIN_ID
      ) {
        switchChain({ chainId: SEPOLIA_CHAIN_ID })
      }
    }, [connection.status, connection.chainId])
    */
    ```

3.  புதிய பிணையத்தில் உங்கள் ஒப்பந்தங்களுக்கான முகவரியைச் செயலி அறிந்திருப்பதை உறுதிசெய்ய `src/Greeter.tsx` ஐத் திருத்தவும்.

    ```ts
    const contractAddrs: AddressPerBlockchainType = {
      // Optimism Sepolia
      11155420: "0x4dd85791923E9294E934271522f63875EAe5806f",

      // Sepolia
      11155111: "0xC87506C66c7896366b9E988FE0aA5B6dDE77CFfA",
    }
    ```

4.  உங்கள் உலாவியில்.

    A. [ChainList](https://chainlist.org/chain/11155420?testnets=true) க்குச் சென்று, உங்கள் பணப்பையில் சங்கிலியைச் சேர்க்க அட்டவணையின் வலது பக்கத்தில் உள்ள பொத்தான்களில் ஒன்றைக் கிளிக் செய்யவும்.

    B. செயலியில், தொகுதிச்சங்கிலியை மாற்ற **Disconnect** செய்துவிட்டு மீண்டும் இணைக்கவும். இதைக் கையாளச் சிறந்த வழிகள் உள்ளன, ஆனால் அவற்றுக்குச் செயலி மாற்றங்கள் தேவைப்படும்.

## முடிவுரை {#conclusion}

நிச்சயமாக, `Greeter` க்குப் பயனர் இடைமுகத்தை வழங்குவது பற்றி நீங்கள் கவலைப்பட மாட்டீர்கள். உங்கள் சொந்த ஒப்பந்தங்களுக்குப் பயனர் இடைமுகத்தை உருவாக்க நீங்கள் விரும்புவீர்கள். உங்கள் சொந்த செயலியை உருவாக்க, இந்தப் படிகளை இயக்கவும்:

1. ஒரு Wagmi செயலியை உருவாக்கக் குறிப்பிடவும்.

   ```sh copy
   npm create wagmi
   ```

2. தொடர `y` எனத் தட்டச்சு செய்யவும்.

3. செயலிக்குப் பெயரிடவும்.

4. **React** கட்டமைப்பைத் தேர்ந்தெடுக்கவும்.

5. **Vite** மாறுபாட்டைத் தேர்ந்தெடுக்கவும்.

இப்போது சென்று உங்கள் ஒப்பந்தங்களை உலகெங்கிலும் பயன்படுத்தக்கூடியதாக மாற்றுங்கள்.

[எனது மேலும் பல பணிகளை இங்கே காணவும்](https://cryptodocguy.pro/).
