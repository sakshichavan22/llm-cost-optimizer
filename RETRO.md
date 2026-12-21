# Meterline — Project Retrospective

## 1. What was the hardest bug or technical challenge?

The most challenging part of building Meterline was integrating natural-language workload extraction with the existing cost calculator. The application needed to accept a plain-English description, send it to the Gemini API, receive structured workload information, validate the response, and allow the user to review the extracted values before applying them.

Keeping this workflow connected to the existing React and TypeScript application required attention to data structure and validation. The API response format and dashboard integration also needed debugging. I tested the changes through the application and corrected integration issues before considering the workflow complete.

Another challenge was maintaining code quality while adding functionality. A React lint error appeared during the workload-persistence work. I investigated and fixed it, then verified the project using automated checks and GitHub Actions.

This experience taught me that connecting two working components can be more difficult than implementing either component separately. Clear data contracts, validation, and testing are important when integrating APIs with frontend applications.

## 2. Which decision did you reverse or reconsider?

One important architectural decision was to keep the cost calculation logic separate from the React interface. Initially, it might have been simpler to place calculation logic directly inside dashboard components. However, keeping the cost engine in a separate TypeScript module made the calculations easier to test and maintain.

I also reconsidered how the Gemini integration should affect the calculator. The extracted workload should not automatically change the calculator without user review. Instead, the application presents extracted information for review before the user applies it.

This approach provides more control and reduces the risk of using incomplete or incorrectly interpreted information.

The project also required reconsidering how to describe cost savings. The displayed savings are estimates based on configured model prices and assumptions. They should not be presented as guaranteed savings or actual billing results.

These decisions helped me prioritize maintainability, user control, and transparency over making the application appear more complete than it is.

## 3. How did your AI prompt evolve? Describe a failed attempt and its correction.

The Gemini integration was designed to convert a plain-English workload description into structured information that the calculator could use.

An important prompt-design requirement was to distinguish workload extraction from cost calculation. Gemini should identify workload characteristics and return structured information rather than independently calculate financial savings or select an optimization strategy.

The prompt and response handling needed to account for incomplete or ambiguous descriptions. For example, a user might describe a customer-support application but omit the monthly request count or average token usage. The system should not silently treat invented values as confirmed facts.

The intended correction is to validate the returned structure and allow the user to review the extracted fields before applying them.

The project uses a server-side Gemini integration through a Vercel serverless endpoint. This also helps keep the API key outside the browser-facing code.

The prompt and schema are documented in PROMPTS.md. Further testing with incomplete, ambiguous, and unusual workload descriptions remains necessary.

## 4. How did you use AI coding tools, what did you distrust, and when did you catch an error?

I used AI assistance during requirement analysis, code drafting, debugging, understanding TypeScript and React errors, and preparing project documentation.

AI suggestions helped me understand unfamiliar implementation details and move through the development process. However, I did not treat generated code or explanations as automatically correct.

One important lesson was that generated code can contain syntax, integration, or lint problems even when the overall approach looks reasonable. During the workload-persistence work, a React lint error appeared in GitHub Actions. I investigated the failure, corrected the implementation, and checked the workflow again.

I also used local testing and production builds to verify changes. The project had 28 automated tests passing across two test files, and the production build completed successfully on 21 December 2026.

I learned that AI is most useful as a development assistant when its output is checked against actual application behavior, test results, and project requirements.

## 5. How would you rate yourself, and what would you improve?

I would rate my current work as a working prototype rather than a production-ready platform. I successfully developed a React and TypeScript dashboard, integrated Gemini-powered workload extraction, implemented cost-estimation logic, added automated tests, configured GitHub Actions, and deployed the application using Vercel.

The project helped me gain practical experience with frontend development, API integration, validation, testing, version control, and deployment.

However, several important requirements remain incomplete. The application does not yet have a persistent database, public shareable reports, transactional email, CSV import, a complete independently verified model catalogue, or production-grade distributed rate limiting. The hard global Gemini spending cap is also not implemented.

If I continued development, I would prioritize verifying provider-specific pricing, improving the accuracy of cost calculations, expanding automated and end-to-end tests, and adding secure backend persistence.

I would also conduct genuine customer interviews to understand how developers and engineering teams currently monitor LLM spending and which optimization features they value most.

Overall, Meterline was a valuable learning project that helped me understand the difference between building a working prototype and delivering a reliable product.