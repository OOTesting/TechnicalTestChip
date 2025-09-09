FROM node:18-alpine

# Set working directory
WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm ci

# Copy project files
COPY . .

# Set a default base URL (can be overridden at runtime)
ENV BASE_URL=https://api.exchangeratesapi.io/v1/

# Run Jest tests and generate jest-html-reporter output
CMD ["sh", "-c", "mkdir -p /app/reports && npm test && echo 'HTML report available at /app/reports/test-report.html'"]



