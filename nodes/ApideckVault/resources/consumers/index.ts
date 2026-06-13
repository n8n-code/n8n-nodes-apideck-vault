import type { INodeProperties } from 'n8n-workflow';

export const consumersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					]
				}
			},
			"options": [
				{
					"name": "Consumers All",
					"value": "Consumers All",
					"action": "Get all consumers",
					"description": "This endpoint includes all application consumers, along with an aggregated count of requests made.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/vault/consumers"
						}
					}
				},
				{
					"name": "Consumers Add",
					"value": "Consumers Add",
					"action": "Create consumer",
					"description": "Create a consumer",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/vault/consumers"
						}
					}
				},
				{
					"name": "Consumers Delete",
					"value": "Consumers Delete",
					"action": "Delete consumer",
					"description": "Delete consumer and all their connections, including credentials.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/vault/consumers/{{$parameter[\"consumer_id\"]}}"
						}
					}
				},
				{
					"name": "Consumers One",
					"value": "Consumers One",
					"action": "Get consumer",
					"description": "Consumer detail including their aggregated counts with the connections they have authorized.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/vault/consumers/{{$parameter[\"consumer_id\"]}}"
						}
					}
				},
				{
					"name": "Consumers Update",
					"value": "Consumers Update",
					"action": "Update consumer",
					"description": "Update consumer metadata such as name and email.",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/vault/consumers/{{$parameter[\"consumer_id\"]}}"
						}
					}
				},
				{
					"name": "Consumer Request Counts All",
					"value": "Consumer Request Counts All",
					"action": "Consumer request counts",
					"description": "Get consumer request counts within a given datetime range.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/vault/consumers/{{$parameter[\"consumer_id\"]}}/stats"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /vault/consumers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers All"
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
						"Consumers"
					],
					"operation": [
						"Consumers All"
					]
				}
			}
		},
		{
			"displayName": "Cursor",
			"name": "cursor",
			"description": "Cursor to start from. You can find cursors for next/previous pages in the meta.cursors property of the response.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cursor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers All"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Number of results to return. Minimum 1, Maximum 200, Default 20",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers All"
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
						"Consumers"
					],
					"operation": [
						"Consumers All"
					]
				}
			}
		},
		{
			"displayName": "POST /vault/consumers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Add"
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
						"Consumers"
					],
					"operation": [
						"Consumers Add"
					]
				}
			}
		},
		{
			"displayName": "Aggregated Request Count",
			"name": "aggregated_request_count",
			"type": "number",
			"default": 101,
			"routing": {
				"send": {
					"property": "aggregated_request_count",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Add"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "application_id",
			"type": "string",
			"default": "dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX",
			"description": "ID of your Apideck Application",
			"routing": {
				"send": {
					"property": "application_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Add"
					]
				}
			}
		},
		{
			"displayName": "Connections",
			"name": "connections",
			"type": "json",
			"default": "[\n  {\n    \"auth_type\": \"oauth2\",\n    \"consumer_id\": \"test_user_id\",\n    \"created_at\": \"2020-09-19T12:18:37.071Z\",\n    \"enabled\": true,\n    \"icon\": \"https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png\",\n    \"id\": \"1111+test_user_id\",\n    \"logo\": \"https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg\",\n    \"metadata\": {\n      \"account\": {\n        \"id\": \"c01458a5-7276-41ce-bc19-639906b0450a\",\n        \"name\": \"My Company\"\n      },\n      \"plan\": \"enterprise\"\n    },\n    \"name\": \"Salesforce\",\n    \"service_id\": \"teamleader\",\n    \"settings\": {\n      \"instance_url\": \"https://eu28.salesforce.com\"\n    },\n    \"state\": \"authorized\",\n    \"tag_line\": \"CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.\",\n    \"unified_api\": \"crm\",\n    \"updated_at\": \"2020-09-19T12:18:37.071Z\",\n    \"website\": \"https://www.salesforce.com\"\n  }\n]",
			"routing": {
				"send": {
					"property": "connections",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Add"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Consumer ID",
			"name": "consumer_id",
			"type": "string",
			"default": "test_consumer_id",
			"description": "Unique consumer identifier. You can freely choose a consumer ID yourself. Most of the time, this is an ID of your internal data model that represents a user or account in your system (for example account:12345). If the consumer doesn't exist yet, Vault will upsert a consumer based on your ID.",
			"routing": {
				"send": {
					"property": "consumer_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Add"
					]
				}
			}
		},
		{
			"displayName": "Created",
			"name": "created",
			"type": "string",
			"default": "2021-05-07T12:55:42.242Z",
			"routing": {
				"send": {
					"property": "created",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Add"
					]
				}
			}
		},
		{
			"displayName": "Metadata",
			"name": "metadata",
			"type": "json",
			"default": "{\n  \"account_name\": \"SpaceX\",\n  \"email\": \"elon@musk.com\",\n  \"image\": \"https://www.spacex.com/static/images/share.jpg\",\n  \"user_name\": \"Elon Musk\"\n}",
			"description": "The metadata of the consumer. This is used to display the consumer in the sidebar. This is optional, but recommended.",
			"routing": {
				"send": {
					"property": "metadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Add"
					]
				}
			}
		},
		{
			"displayName": "Modified",
			"name": "modified",
			"type": "string",
			"default": "2021-05-07T12:55:42.242Z",
			"routing": {
				"send": {
					"property": "modified",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Add"
					]
				}
			}
		},
		{
			"displayName": "Request Count Updated",
			"name": "request_count_updated",
			"type": "string",
			"default": "2021-05-07T12:55:42.242Z",
			"routing": {
				"send": {
					"property": "request_count_updated",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Add"
					]
				}
			}
		},
		{
			"displayName": "Request Counts",
			"name": "request_counts",
			"type": "json",
			"default": "{\n  \"proxy\": 10,\n  \"unify\": 100,\n  \"vault\": 21\n}",
			"routing": {
				"send": {
					"property": "request_counts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Add"
					]
				}
			}
		},
		{
			"displayName": "Services",
			"name": "services",
			"type": "json",
			"default": "[\n  \"salesforce\",\n  \"stripe\"\n]",
			"routing": {
				"send": {
					"property": "services",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Add"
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
						"Consumers"
					],
					"operation": [
						"Consumers Add"
					]
				}
			}
		},
		{
			"displayName": "DELETE /vault/consumers/{consumer_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Delete"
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
						"Consumers"
					],
					"operation": [
						"Consumers Delete"
					]
				}
			}
		},
		{
			"displayName": "Consumer ID",
			"name": "consumer_id",
			"required": true,
			"description": "ID of the consumer to return",
			"default": "test_user_id",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Delete"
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
						"Consumers"
					],
					"operation": [
						"Consumers Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /vault/consumers/{consumer_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers One"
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
						"Consumers"
					],
					"operation": [
						"Consumers One"
					]
				}
			}
		},
		{
			"displayName": "Consumer ID",
			"name": "consumer_id",
			"required": true,
			"description": "ID of the consumer to return",
			"default": "test_user_id",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers One"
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
						"Consumers"
					],
					"operation": [
						"Consumers One"
					]
				}
			}
		},
		{
			"displayName": "PATCH /vault/consumers/{consumer_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Update"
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
						"Consumers"
					],
					"operation": [
						"Consumers Update"
					]
				}
			}
		},
		{
			"displayName": "Consumer ID",
			"name": "consumer_id",
			"required": true,
			"description": "ID of the consumer to return",
			"default": "test_user_id",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Update"
					]
				}
			}
		},
		{
			"displayName": "Metadata",
			"name": "metadata",
			"type": "json",
			"default": "{\n  \"account_name\": \"SpaceX\",\n  \"email\": \"elon@musk.com\",\n  \"image\": \"https://www.spacex.com/static/images/share.jpg\",\n  \"user_name\": \"Elon Musk\"\n}",
			"description": "The metadata of the consumer. This is used to display the consumer in the sidebar. This is optional, but recommended.",
			"routing": {
				"send": {
					"property": "metadata",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumers Update"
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
						"Consumers"
					],
					"operation": [
						"Consumers Update"
					]
				}
			}
		},
		{
			"displayName": "GET /vault/consumers/{consumer_id}/stats",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumer Request Counts All"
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
						"Consumers"
					],
					"operation": [
						"Consumer Request Counts All"
					]
				}
			}
		},
		{
			"displayName": "Consumer ID",
			"name": "consumer_id",
			"required": true,
			"description": "ID of the consumer to return",
			"default": "test_user_id",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumer Request Counts All"
					]
				}
			}
		},
		{
			"displayName": "Start Datetime",
			"name": "start_datetime",
			"required": true,
			"description": "Scopes results to requests that happened after datetime",
			"default": "2021-05-01T12:00:00.000Z",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "start_datetime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumer Request Counts All"
					]
				}
			}
		},
		{
			"displayName": "End Datetime",
			"name": "end_datetime",
			"required": true,
			"description": "Scopes results to requests that happened before datetime",
			"default": "2021-05-30T12:00:00.000Z",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "end_datetime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Consumers"
					],
					"operation": [
						"Consumer Request Counts All"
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
						"Consumers"
					],
					"operation": [
						"Consumer Request Counts All"
					]
				}
			}
		},
];
