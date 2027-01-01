import { expect, userEvent, waitFor, within } from "storybook/test"
import type { Meta, StoryObj } from "@storybook/nextjs"

import { StandaloneQuizClient } from "../QuizWidget/QuizWidgetClient"

import { LAYER_2_QUIZ_KEY, layer2Questions } from "./utils"

const meta = {
  title: "Components / Features / Quiz / QuizWidget",
  component: StandaloneQuizClient,
  tags: ["autodocs"],
  args: {
    quizKey: LAYER_2_QUIZ_KEY,
  },
  argTypes: {
    quizKey: {
      table: {
        disable: true,
      },
    },
  },
} satisfies Meta<typeof StandaloneQuizClient>

export default meta

type Story = StoryObj<typeof meta>

const playQuiz =
  (outcome: "correct" | "incorrect", resultText: string): Story["play"] =>
  async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    const quizWidget = canvas.getByTestId("quiz-widget")
    await expect(quizWidget).toBeInTheDocument()

    await waitFor(() =>
      expect(canvas.getByTestId("check-answer-button")).toBeDisabled()
    )

    await step(`Give ${outcome} answers to all questions`, async () => {
      for (let i = 0; i < layer2Questions.length; i++) {
        const questionGroupId = canvas.getByTestId("question-group").id
        const questionAnswers = canvas.getAllByTestId("quiz-question-answer")
        const currentQuestionBank = layer2Questions.find(
          ({ id }) => id === questionGroupId
        )!
        await userEvent.click(
          questionAnswers.find(
            (answer) =>
              (answer.id === currentQuestionBank.correctAnswerId) ===
              (outcome === "correct")
          )!
        )

        await userEvent.click(canvas.getByTestId("check-answer-button"))
        await expect(
          canvas.getByTestId(`answer-status-${outcome}`)
        ).toBeInTheDocument()

        if (i === layer2Questions.length - 1) {
          await userEvent.click(canvas.getByTestId("see-results-button"))
        } else {
          await userEvent.click(canvas.getByTestId("next-question-button"))
        }
      }
    })

    await step("Check the results page", async () => {
      await expect(canvasElement).toHaveTextContent(resultText)
    })
  }

export const AllCorrectQuestions: Story = {
  play: playQuiz("correct", "100%"),
}

export const AllIncorrectQuestions: Story = {
  play: playQuiz("incorrect", "Your results"),
}
