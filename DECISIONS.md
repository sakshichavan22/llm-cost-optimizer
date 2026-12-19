
# Technical Decisions

## 1. React and TypeScript
Selected React with TypeScript to build a component-based interface with type safety and maintainability.

## 2. Vite
Selected Vite for fast development and production builds.

## 3. Pure TypeScript Cost Engine
Kept cost calculations separate from the UI so that calculations can be tested independently and remain predictable.

## 4. Quality-Based Model Selection
Model recommendations consider the minimum required quality tier before comparing estimated costs.

## 5. Pricing Transparency
Pricing sources are documented, and unverified catalogue values are not presented as verified prices.

## 6. Testing
Selected Vitest for automated unit tests covering cost calculations and workload validation.

## 7. Deployment and CI
Used GitHub for source control, GitHub Actions for automated checks, and Vercel for deployment.

## 8. Current Limitations
The current application is a frontend prototype. It does not yet connect to live provider billing APIs or include production backend integrations, authentication, or persistent customer data.
