---
sidebar_position: 1.5
---

# AI Assistant (Content)

The **AI Assistant** add-on suggests texts while you edit a project: image captions, a meta description with a short introduction, and the first draft of a case study. You use your own account at an AI service, and you check every text before it is saved.

## Setting it up

1. Create an API key at your AI service, and set a spend limit there. The service bills your own account for every suggestion. For Claude, create the key in the [Claude Console](https://platform.claude.com).
2. Go to **TZ Portfolio → Addons** and open **AI Assistant**.
3. In the **AI Service** tab, choose the **Service**, enter the **API Key** and choose the **Model**.
4. Save. The key is kept in the database of your site and is never shown again. To delete it, tick **Remove the saved key** and save.

## Using it in an article

The **AI Assistant** tab is in the article form of the administrator, not in the front-end form. It appears for users who may create or edit articles.

![The AI Assistant tab of the article form](/img/add-ons/ai-assistant.png)

1. Open an article that has at least a title and some text, or write a few words into **Notes for the Assistant**: who the client is, what they needed, what you did and what changed. Keywords are enough. **Add Values of Fields** puts the extra fields of the article into the notes. The notes are not saved with the article.
2. Press **Suggest** in one of the three parts:

   | Part | What you get | Where it goes |
   | --- | --- | --- |
   | **Image Captions** | A caption for the main image and the images of the [Image Gallery](../image-gallery.md). Clear **Only images without a caption** to get new captions for all images. | **Use These Captions** fills in the captions. They are also the alternative text of the images. |
   | **Description** | A **Meta Description** for search engines and a short **Introduction**. | **Use as Meta Description** and **Add to the Start of the Text**. |
   | **Case Study Draft** | **Challenge**, **Solution** and **Results**. | **Add to the Case Study Tab** if the [Case Study](./case-study.md) add-on is installed, otherwise **Add to the End of the Text**. |

3. Edit the suggestion, then press the button that uses it.
4. Save the article. Until then, nothing has changed.

:::warning
Check the facts before you publish a suggestion. Gaps in a draft are marked with \[square brackets\], so you can see what is missing.
:::

The suggestions are written in the language of the project.

## What is sent to the AI service

Data leaves your site only when somebody presses **Suggest**: the title, category, tags and text of the article, the notes, and small copies of the images when you ask for captions. If your projects are confidential, check the terms of the service first.

## Options

Open **Addons → AI Assistant**.

| Option | Default | Description |
| --- | --- | --- |
| **Service** | Claude (Anthropic) | *Claude (Anthropic)* or *Other Service, OpenAI-compatible*. |
| **API Key** | empty | The key of your account. For another service you can leave it empty if the server needs no key, such as Ollama in your own network. |
| **Model** (Claude) | Claude Opus 5.6 | *Claude Opus 5.6* writes best, *Claude Sonnet 5.6* costs about half of it and *Claude Haiku 5.5* only a small part. Choose *Another Model* to type a **Model ID**. |
| **API Address** (other service) | empty | The part of the address before `/chat/completions`, see below. |
| **Model** (other service) | empty | The ID of the model, as in the documentation of the service. Captions need a model that can read images. |

| Service | API Address |
| --- | --- |
| OpenAI | `https://api.openai.com/v1` |
| Gemini | `https://generativelanguage.googleapis.com/v1beta/openai` |
| Ollama on the same server | `http://localhost:11434/v1` |

## If no suggestion appears

| Message | What to do |
| --- | --- |
| *The AI service is not set up yet.* | Add the API key in the options of the add-on. |
| *The AI service did not accept the API key.* | Create a new key and enter it in the options. |
| *The model or the address was not found.* | Check the **Model** and the **API Address**. |
| *No connection to …* | Your server may not reach the service. Ask your host whether outgoing connections are blocked. |
| *Too many requests or the limit of the account is reached.* | Wait a minute, or raise the limit of your account. |
