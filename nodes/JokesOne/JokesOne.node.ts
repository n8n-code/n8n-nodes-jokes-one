import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { jodDescription } from './resources/jod';
import { jokeDescription } from './resources/joke';

export class JokesOne implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Jokes One',
                name: 'N8nDevJokesOne',
                icon: { light: 'file:./jokes-one.png', dark: 'file:./jokes-one.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Jokes One API provides REST API access to its jokes platform.',
                defaults: { name: 'Jokes One' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevJokesOneApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Jod",
					"value": "Jod",
					"description": "Access joke of the day service. Use this to get the joke of the day in various categories. This is a free API that is available to public. You must credit Jokes One if you are using the free version. "
				},
				{
					"name": "Joke",
					"value": "Joke",
					"description": "Access random joke service. Use this to get random jokes , jokes filtered by authors or tags etc. You need an API key to access this service."
				}
			],
			"default": ""
		},
		...jodDescription,
		...jokeDescription
                ],
        };
}
