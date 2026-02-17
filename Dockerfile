# Official Playwright Docker image with Node 20 and all browsers
FROM mcr.microsoft.com/playwright:latest

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install npm dependencies
RUN npm install

# Copy the rest of your project
COPY . .

# Run Playwright tests headless
CMD ["npx", "playwright", "test"]
