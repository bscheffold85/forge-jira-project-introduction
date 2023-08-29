# Forge Project Introduction for Jira

[![Atlassian license](https://img.shields.io/badge/license-Apache%202.0-blue.svg?style=flat-square)](LICENSE) [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat-square)](CONTRIBUTING.md)

This is a Forge app that demonstrates the use of `Inline` and `Stack` UI Kit 2 layout components. It is an app to introduce to any users that may come across your project - a quick TLDR of what the project is about and the key milestones.

![](screenshot-project-intro.png)

*App in Project Page*

![](Stack-Inline-Diagram.png)

*Stack and Inline layout components*

## Requirements

See [Set up Forge](https://developer.atlassian.com/platform/forge/getting-started/) for instructions to get set up.

## Quick start

Once you have logged into the CLI (`forge login`), follow the steps below to install the app onto your site:

1. Clone this repository:
    
    `git clone git@bitbucket.org:atlassian/forge-jira-project-introduction.git`
1. Change to the app directory:

    `cd forge-jira-project-introduction`

1. Register the app:
   
    `forge register`

1. Build and deploy your app by running:

    `forge deploy`

1. Install your app in an Atlassian site by running:

    `forge install`

1. Develop your app by running `forge tunnel` to proxy invocations locally:

    `forge tunnel`

## Usage

To customise this app, you need to modify the values in ![index.jsx](src/frontend/index.jsx).

## Documentation

See [developer.atlassian.com/platform/forge/](https://developer.atlassian.com/platform/forge) for more documentation and tutorials
explaining Forge.

## Contributions

Contributions to Project Introduction for Jira are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details. 

## License

Copyright (c) 2023 Atlassian and others.
Apache 2.0 licensed, see [LICENSE](LICENSE) file.

[![With ❤️ from Atlassian](https://raw.githubusercontent.com/atlassian-internal/oss-assets/master/banner-cheers-light.png)](https://www.atlassian.com)