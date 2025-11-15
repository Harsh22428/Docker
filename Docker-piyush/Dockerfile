FROM ubuntu 
# code of download of node of ubuntu
# if the code of ubuntu of node js is above the copy files then at every thime when change the code it will again download the ubuntu node js that's it is taken in above 
RUN apt-get update
RUN apt-get install -y curl
RUN curl -sL https://deb.nodesource.com/setup_18.x | bash -
RUN apt-get upgrade -y
RUN apt-get install -y nodejs
    
 # here we can choose node container then no require of ubuntu 

COPY package.json package.json
COPY package-lock.json package-lock.json
COPY main.js main.js

RUN npm install

ENTRYPOINT [ "node", "main.js" ]


# docker build -t piyushgarg-nodejs .    for making the dockerfile
# here . shows docker file is main folder


# docker is container which is treat as mini computer network and has own filesystem
# which work is port from your machine to container