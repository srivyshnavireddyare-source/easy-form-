FROM nginx:alpine
COPY index.html style.css polish.js /usr/share/nginx/html/
EXPOSE 80
