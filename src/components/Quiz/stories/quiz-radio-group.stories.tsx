import { useTranslations } from "next-intl"
import { fn } from "storybook/test"
import type { Meta, StoryObj } from "@storybook/nextjs"

import { QuizContent } from "../QuizWidget/QuizContent"
import { QuizRadioGroup } from "../QuizWidget/QuizRadioGroup"

import { LAYER_2_QUIZ_TITLE_KEY, layer2Questions } from "./utils"

const meta = {
  title: "Components / Features / Quiz / QuizWidget / RadioGroup",
  component: QuizRadioGroup,
  tags: ["autodocs"],
  decorators: [
    (Story, { args }) => {
      const t = useTranslations("common")
      return (
        <QuizContent
          title={t(LAYER_2_QUIZ_TITLE_KEY)}
          answerStatus={args.answerStatus}
        >
          <Story />
        </QuizContent>
      )
    },
  ],
} satisfies Meta<typeof QuizRadioGroup>

export default meta

type Story = StoryObj<typeof meta>

export const StartQuestion: Story = {
  args: {
    answerStatus: null,
    currentQuestionAnswerChoice: null,
    currentQuestionIndex: 0,
    questions: layer2Questions,
    setCurrentQuestionAnswerChoice: fn(),
  },
}

export const SelectedAnswer: Story = {
  args: {
    ...StartQuestion.args,
    currentQuestionAnswerChoice: { answerId: "rollups-1-a", isCorrect: true },
  },
}

export const SelectedCorrectAnswer: Story = {
  args: {
    ...SelectedAnswer.args,
    answerStatus: "correct",
  },
}

export const SelectedIncorrectAnswer: Story = {
  args: {
    ...StartQuestion.args,
    answerStatus: "incorrect",
    currentQuestionAnswerChoice: { answerId: "rollups-1-b", isCorrect: false },
  },
}
