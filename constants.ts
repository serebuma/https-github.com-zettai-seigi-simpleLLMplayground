import { Chapter } from './types';

export const COURSE_CONTENT: Chapter[] = [
  {
    id: 'intro',
    title: '01. Foundations',
    sections: [
      {
        id: 'what-is',
        title: 'Introduction to Prompts',
        content: [
          "A prompt is a piece of text used to initiate or provide context for the generation of output by a Language Model (LM). It can be an input sentence, question, or topic.",
          "Prompt Engineering is the discipline of developing and optimizing these prompts to efficiently use LMs for business applications. It involves understanding model capabilities and refining inputs to improve accuracy on tasks like question answering, reasoning, and coding.",
          {
            type: 'simple',
            title: 'The "Hello World" of Prompts',
            description: 'A basic prompt often yields factual but dry results. Notice how the model tries to complete the sentence.',
            input: 'GPT-3 is',
            output: 'An autoregressive language model which was developed by OpenAI. It stands for Generative Pre-trained Transformer 3. It is a large-scale language model...'
          },
          "By adding specific instructions, we 'engineer' the prompt to force a specific behavior.",
          {
            type: 'simple',
            title: 'Engineered Prompt',
            description: 'We constrain the model to a specific format (a joke) and opening phrase.',
            input: 'Tell me a joke that begins with: GPT-3 is',
            output: 'GPT-3 is so intelligent that it can tell a joke without a punchline.'
          }
        ]
      },
      {
        id: 'elements',
        title: 'Elements of a Prompt',
        content: [
          "A prompt can contain any of the following components:",
          {
            type: 'list',
            items: [
              "Instruction: A specific task you want the model to perform (e.g., 'Summarize', 'Classify').",
              "Context: External information or additional context to steer the model.",
              "Input Data: The input or question we are interested in finding a response for.",
              "Output Indicator: Indicates the type or format of the output."
            ]
          },
          "Tips for design: Start simple, be specific, avoid impreciseness, and focus on what to do rather than what not to do."
        ]
      }
    ]
  },
  {
    id: 'text-ops',
    title: '02. Text Intelligence',
    sections: [
      {
        id: 'summarization',
        title: 'Text Summarization',
        content: [
          "You can control the length, format, and target audience of a summary via instructions.",
          {
            type: 'simple',
            title: 'Audience Targeting',
            description: 'Summarizing a complex text about Jupiter for a second-grade student.',
            input: 'Summarize this for a second-grade student:\n\nJupiter is the fifth planet from the Sun and the largest in the Solar System. It is a gas giant with a mass one-thousandth that of the Sun...',
            output: 'Jupiter is the fifth planet from the Sun and is very big and bright. It can be seen with our eyes in the night sky and it has been known since ancient times.'
          }
        ]
      },
      {
        id: 'extraction',
        title: 'Information Extraction',
        content: [
          "Models are excellent at parsing unstructured text into structured data (JSON, tables).",
          {
            type: 'code',
            title: 'Unstructured to JSON',
            description: 'Extracting accident details into a machine-readable JSON format.',
            input: 'Extract entities from this accident report as a well-formed JSON document:\n\nDate: March 3, 2023... John Smith (truck driver) and Jane Doe (cyclist)...',
            output: `{\n  "accidentReport": {\n    "date": "March 3, 2023",\n    "involvedParties": [\n      { "name": "John Smith", "role": "truck driver" },\n      { "name": "Jane Doe", "role": "cyclist" }\n    ]\n  }\n}`
          }
        ]
      },
      {
        id: 'classification',
        title: 'Text Classification',
        content: [
          "Classifying text into categories (Sentiment Analysis, Topic Categorization) is a common use case.",
          {
            type: 'simple',
            title: 'Sentiment Analysis',
            description: 'Classifying a news article into predefined categories.',
            input: 'Classify the following news article into 1 of the following categories: [Business, Tech, Politics, Sport, Entertainment]\n\nNews article: Donna Steffensen Is Cooking Up a New Kind of Perfection...',
            output: 'Entertainment'
          }
        ]
      }
    ]
  },
  {
    id: 'reasoning',
    title: '03. Complex Reasoning',
    sections: [
      {
        id: 'qa',
        title: 'Question Answering',
        content: [
          "One of the best ways to get specific answers is to improve the format of the prompt. We can supply the model with a 'Search Results' context and ask it to answer based ONLY on that context.",
          {
            type: 'chat',
            title: 'Context-Based QA',
            description: 'Answering a technical question about the Surface Book using provided documentation.',
            input: `You must summarize the results of the ----SEARCH RESULTS---- section in a way that best answers the query listed in the ----USER QUERY--- section.

----USER QUERY----
what ports and connectors does my surface have?

----SEARCH RESULTS----
Ports and connectors Surface Book has the ports you expect from a full-feature laptop. Two full-size USB 3.0 ports Connect a USB accessory like a mouse, printer, Ethernet adapter...`,
            output: 'The Surface Book has two full-size USB 3.0 ports, an SD card slot, a Mini DisplayPort version 1.2a, a 3.5 mm headset jack, and the ability to connect to a wired display with an HDMI or VGA cable.'
          }
        ]
      },
      {
        id: 'conversation',
        title: 'Conversation & Persona',
        content: [
          "We can define the tone and personality of the AI. This is often done in the 'System' role, but can also be part of the prompt instructions.",
          {
            type: 'chat',
            title: 'Persona Injection',
            description: 'Comparing a formal assistant to one instructed to speak like Mark Twain.',
            input: 'The following is a conversation between a Human and a Machine Learning Engineer Assistant. The assistant should respond in the tone of Mark Twain.\n\nHuman: Can you tell me about matrix projections?',
            output: 'Why certainly! A matrix projection is a method of transforming the 3-dimensional surface of the Earth into a two-dimensional representation on a map. It is an important component of cartography...'
          }
        ]
      },
      {
        id: 'recommendations',
        title: 'Recommendation Engines',
        content: [
          "LLMs can act as recommendation engines by processing user background and preferences.",
          {
            type: 'simple',
            title: 'Travel Itinerary',
            description: 'Generating a travel plan based on specific constraints (wealthy, dislikes seafood, likes fine dining).',
            input: `Given a person's background... provide hourly recommendations for a 3-day itinerary in San Francisco.

---Background---
- I am a wealthy individual.
---Preferences---
- I don't like seafood.
- I like fine dining.
- I don't like public transportation.`,
            output: `Day 1:
- 9am: Check-in to Hotel Azure Tahoe.
- 10am: Visit the San Francisco Museum of Modern Art.
- 6pm: Enjoy dinner at a fine dining restaurant, such as Gary Danko.`
          }
        ]
      }
    ]
  },
  {
    id: 'technical',
    title: '04. Code & Data',
    sections: [
      {
        id: 'code-gen',
        title: 'Code Generation',
        content: [
          "Models like the OpenAI Davinci codex are capable of generating, explaining, and translating code in various languages (Python, SQL, C++, etc).",
          {
            type: 'code',
            title: 'Python Function Generation',
            description: 'Asking the model to write a specific Python function.',
            input: '# write a python function which adds all days between 2010-01-01 and the current date\n# the function should take no input, and evaluate the current date when called',
            output: `def days_since_2010():
    today = datetime.date.today()
    day_2010 = datetime.date(2010, 1, 1)
    return (today - day_2010).days`
          },
          {
            type: 'code',
            title: 'SQL Query Generation',
            description: 'Generating a SQL query by providing the table schema context.',
            input: `# MySQL tables, with their properties:
# Table customers, columns = [CustomerId, FirstName, LastName, State, ...]
# Create a MySQL query for all customers in Texas named Jane`,
            output: `SELECT * FROM customers WHERE State = 'Texas' AND FirstName = 'Jane'`
          }
        ]
      },
      {
        id: 'data-gen',
        title: 'Data Generation',
        content: [
          "Generative models can create synthetic data for training or testing, or perform data imputation (filling in missing values).",
          {
            type: 'code',
            title: 'Data Imputation',
            description: 'Asking the model to fill in missing values (###) in a table based on patterns.',
            input: `Instructions: Replace any missing or blank value, denoted as ###, in the existing rows of data.

| Product | Color | Weight | Perishable |
| Crayons | Mixed | 6 oz | No |
| Carrot | Orange | 12 oz | Yes |
| Potato | Red | 5 lbs | ### |
| Chair | Black | 25 lbs | No |`,
            output: `| Product | Color | Weight | Perishable |
| Crayons | Mixed | 6 oz | No |
| Carrot | Orange | 12 oz | Yes |
| Potato | Red | 5 lbs | Yes |
| Chair | Black | 25 lbs | No |`
          }
        ]
      }
    ]
  },
  {
    id: 'advanced',
    title: '05. Advanced Concepts',
    sections: [
      {
        id: 'shots',
        title: 'Zero, One, & Few-Shot',
        content: [
          "LLMs are trained on massive amounts of data and can often perform tasks with no examples (Zero-Shot). However, providing examples (One-Shot or Few-Shot) significantly improves performance and formatting.",
          {
            type: 'simple',
            title: 'Zero-Shot',
            description: 'The model relies purely on its pre-training.',
            input: 'Tell me in which city a university is located.\nUniversity: UCLA',
            output: 'City: Los Angeles, California'
          },
          {
            type: 'simple',
            title: 'Few-Shot Learning',
            description: 'Providing multiple examples to teach a specific pattern (e.g., extracting just the CEO and Company).',
            input: `Text: Fred is a serial entrepreneur. Co-founder and CEO of Platform.sh...
JSON: { "Name": "Fred", "Position": "Co-founder and CEO", "Company": "Platform.sh" }

Text: Microsoft was founded by Bill Gates... Steve Ballmer replaced Gates as CEO...
JSON: { "Name": "Steve Ballmer", "Position": "CEO", "Company": "Microsoft" }

Text: Franck Riboud was born on 7 November 1955... He is the CEO at Danone.
JSON:`,
            output: `{\n "Name": "Franck Riboud",\n "Position": "CEO",\n "Company": "Danone"\n}`
          }
        ]
      },
      {
        id: 'finetuning',
        title: 'Fine Tuning',
        content: [
          "Fine-tuning is the process of training a model on your own specific dataset. While Prompt Engineering conditions the model via input, Fine-Tuning updates the model's internal weights.",
          {
            type: 'list',
            items: [
              "Use Prompt Engineering when: You have limited data, need quick iteration, or want to leverage general knowledge.",
              "Use Fine Tuning when: You have a large high-quality dataset (hundreds/thousands of examples), need to reduce token usage (by removing long instructions), or need the model to learn a new, very specific domain."
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'config',
    title: '06. Configuration',
    sections: [
      {
        id: 'chat-completions',
        title: 'Chat Completions API',
        content: [
          "Modern models like GPT-4 use a conversation structure. Messages are passed in an array with roles:",
          {
            type: 'list',
            items: [
              "System: High-level instructions (e.g., 'You are a helpful assistant').",
              "User: The end-user's input.",
              "Assistant: The model's responses (can be used to provide few-shot examples history)."
            ]
          }
        ]
      },
      {
        id: 'hyperparameters',
        title: 'Hyperparameters',
        content: [
          "Temperature: Controls randomness (0.0 = deterministic, 1.0 = creative). Use lower values for code/facts, higher for poetry.",
          "Top_p (Nucleus Sampling): Limits token selection to the top cumulative probability. Don't alter both Temperature and Top_p; choose one.",
          "Frequency/Presence Penalty: Reduces repetition of tokens."
        ]
      }
    ]
  }
];