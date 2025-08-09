# Overview

This is an application meant to help with balancing production lines. The main idea is that it allows a user to input consumed resources and produced resources from a given machine/process. This can be a difficult problem to solve. For example, what if factory A is able to produce 160 of a product in a day, but factory B only consumes 50 of that product per day? Ideally you would produce exactly how much you consume, to avoid needing storage space or shutting down one of your factories.

To start the application, go to the root folder of the app. Run 'npm run dev' to start the development server.



[Software Demo Video](https://youtu.be/-6Ewvn3uoeI)

# Web Pages

There are two main pages, with a ton of interactivity: the main or 'home' page, and the summary page. The main page is where most of the interactivity happens, allowing the user to add machines/nodes and edit them. The summary page is meant to summarize the rate of production/consumption of resources.

# Development Environment

This software was developed using React, NodeJS, and NextJS. It was written in the TypeScript programming language.

# Future Work

* Expand on the summary page
* Refine the UI
* Allow for users to export and import JSON, so that a project can be saved and loaded at a later date
* Allow machines to be 'connected'
* Aggregate all consumed/produced materials to correctly calculate the net production and consumption of materials (if I produce 3 iron and consume 2 iron then I really only produced 1!)