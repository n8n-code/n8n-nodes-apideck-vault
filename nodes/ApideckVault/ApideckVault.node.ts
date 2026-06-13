import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { sessionsDescription } from './resources/sessions';
import { connectionsDescription } from './resources/connections';
import { consumersDescription } from './resources/consumers';
import { logsDescription } from './resources/logs';

export class ApideckVault implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Apideck Vault',
                name: 'N8nDevApideckVault',
                icon: { light: 'file:./apideck-vault.png', dark: 'file:./apideck-vault.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Vault API documentation.',
                defaults: { name: 'Apideck Vault' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApideckVaultApi',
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
					"name": "Sessions",
					"value": "Sessions",
					"description": "A session represents an authorized session for a consumer. A session is a JWT token that is valid for a short time (1h by default). Use this session token to open Hosted Vault or Vault JS for a consumer."
				},
				{
					"name": "Connections",
					"value": "Connections",
					"description": "A connection represents an account of a consumer for a connector. For example a consumer with ID \"test-consumer\" has a Salesforce connection for the CRM API. Connections securely save credentials and settings for a connector."
				},
				{
					"name": "Consumers",
					"value": "Consumers",
					"description": "A consumer represents an account or user in your system. All connections to connectors are scoped to a consumer."
				},
				{
					"name": "Logs",
					"value": "Logs",
					"description": "A log represents a request made for a given consumer. Logs include requests made to unified APIs, connectors and the Vault API."
				}
			],
			"default": ""
		},
		...sessionsDescription,
		...connectionsDescription,
		...consumersDescription,
		...logsDescription
                ],
        };
}
