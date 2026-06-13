import type { INodeProperties } from 'n8n-workflow';

export const sessionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					]
				}
			},
			"options": [
				{
					"name": "Sessions Create",
					"value": "Sessions Create",
					"action": "Create Session",
					"description": "Making a POST request to this endpoint will initiate a Hosted Vault session. Redirect the consumer to the returned\nURL to allow temporary access to manage their integrations and settings.\n\nNote: This is a short lived token that will expire after 1 hour (TTL: 3600).\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/vault/sessions"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /vault/sessions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"Sessions Create"
					]
				}
			}
		},
		{
			"displayName": "X Apideck Consumer ID",
			"name": "x-apideck-consumer-id",
			"required": true,
			"description": "ID of the consumer which you want to get or push data from",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-consumer-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"Sessions Create"
					]
				}
			}
		},
		{
			"displayName": "X Apideck App ID",
			"name": "x-apideck-app-id",
			"required": true,
			"description": "The ID of your Unify application",
			"default": "dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-app-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"Sessions Create"
					]
				}
			}
		},
		{
			"displayName": "Consumer Metadata",
			"name": "consumer_metadata",
			"type": "json",
			"default": "{\n  \"account_name\": \"SpaceX\",\n  \"email\": \"elon@musk.com\",\n  \"image\": \"https://www.spacex.com/static/images/share.jpg\",\n  \"user_name\": \"Elon Musk\"\n}",
			"description": "The metadata of the consumer. This is used to display the consumer in the sidebar. This is optional, but recommended.",
			"routing": {
				"send": {
					"property": "consumer_metadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"Sessions Create"
					]
				}
			}
		},
		{
			"displayName": "Custom Consumer Settings",
			"name": "custom_consumer_settings",
			"type": "json",
			"default": "{\n  \"feature_flag_1\": true,\n  \"tax_rates\": [\n    {\n      \"id\": \"6\",\n      \"label\": \"6%\"\n    },\n    {\n      \"id\": \"21\",\n      \"label\": \"21%\"\n    }\n  ]\n}",
			"description": "Custom consumer settings that are passed as part of the session.",
			"routing": {
				"send": {
					"property": "custom_consumer_settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"Sessions Create"
					]
				}
			}
		},
		{
			"displayName": "Redirect Uri",
			"name": "redirect_uri",
			"type": "string",
			"default": "https://mysaas.com/dashboard",
			"description": "The URL to redirect the user to after the session has been configured.",
			"routing": {
				"send": {
					"property": "redirect_uri",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"Sessions Create"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"allow_actions\": [\n    null\n  ],\n  \"auto_redirect\": false,\n  \"hide_guides\": false,\n  \"hide_resource_settings\": false,\n  \"isolation_mode\": false,\n  \"sandbox_mode\": false,\n  \"session_length\": \"30m\",\n  \"show_logs\": true,\n  \"show_sidebar\": true,\n  \"show_suggestions\": false,\n  \"unified_apis\": [\n    \"crm\"\n  ]\n}",
			"description": "Settings to change the way the Vault is displayed.",
			"routing": {
				"send": {
					"property": "settings",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"Sessions Create"
					]
				}
			}
		},
		{
			"displayName": "Theme",
			"name": "theme",
			"type": "json",
			"default": "{\n  \"favicon\": \"https://res.cloudinary.com/apideck/icons/intercom\",\n  \"logo\": \"https://res.cloudinary.com/apideck/icons/intercom\",\n  \"primary_color\": \"#286efa\",\n  \"privacy_url\": \"https://compliance.apideck.com/privacy-policy\",\n  \"sidepanel_background_color\": \"#286efa\",\n  \"sidepanel_text_color\": \"#FFFFFF\",\n  \"terms_url\": \"https://www.termsfeed.com/terms-conditions/957c85c1b089ae9e3219c83eff65377e\",\n  \"vault_name\": \"Intercom\"\n}",
			"description": "Theming options to change the look and feel of Vault.",
			"routing": {
				"send": {
					"property": "theme",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"Sessions Create"
					]
				}
			}
		},
		{
			"displayName": "API Key API Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sessions"
					],
					"operation": [
						"Sessions Create"
					]
				}
			}
		},
];
