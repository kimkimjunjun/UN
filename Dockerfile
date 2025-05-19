# --- Build Stage ---
# Use a Node.js base image to build the frontend
FROM node:latest as build-stage

# Set the working directory in the container
WORKDIR /app

# Copy package.json and package-lock.json (or yarn.lock) to leverage Docker cache
COPY package*.json ./

# Install project dependencies
RUN npm install

# Copy the rest of your application code
COPY . .

ARG VITE_API_BASE_URL
ARG VITE_KAKAO_JS_KEY
ARG VITE_GOOGLE_CLIENT_ID
ARG VITE_APPLE_CLIENT_ID
ARG VITE_APPLE_REDIRECT_URI


# Build the project using Vite. The output will be in the 'dist' directory by default.
RUN VITE_API_BASE_URL=${VITE_API_BASE_URL} VITE_KAKAO_JS_KEY=${VITE_KAKAO_JS_KEY} VITE_GOOGLE_CLIENT_ID=${VITE_GOOGLE_CLIENT_ID} VITE_APPLE_CLIENT_ID=${VITE_APPLE_CLIENT_ID} VITE_APPLE_REDIRECT_URI=${VITE_APPLE_REDIRECT_URI} npm run build

# --- Serve Stage ---
# Use an Nginx base image to serve the static files
FROM nginx

# Copy the built static files from the build stage to the Nginx serving directory
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Optionally, copy your custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Start Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
