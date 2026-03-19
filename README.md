# keep-alive

A simple script to keep projects from freezing on web hosting sites that will freeze inactive websites by periodically fetching/pinging them.

## Prerequisites
    - Node.js 18

## Instructions

Ensure your bash is in the directory that contains keep-alive.js

You can start the script by using node keep-alive.js followed by the urls you want to keep alive followed by your desired interval in minutes like in the following:

```bash
node keep-alive.js https://www.youtube.com/ https://www.google.com/ 5
```
