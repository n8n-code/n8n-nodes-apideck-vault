import type { INodeProperties } from 'n8n-workflow';

export const connectionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					]
				}
			},
			"options": [
				{
					"name": "Connections Authorize",
					"value": "Connections Authorize",
					"action": "Authorize",
					"description": "__In most cases the authorize link is provided in the ``/connections`` endpoint. Normally you don't need to manually generate these links.__\n\nUse this endpoint to authenticate a user with a connector. It will return a 301 redirect to the downstream connector endpoints.\n\nAuth links will have a state parameter included to verify the validity of the request. This is the url your users will use to activate OAuth supported integration providers.\n\nVault handles the complete Authorization Code Grant Type Flow for you and will redirect you to the dynamic redirect uri you have appended to the url in case this is missing the default redirect uri you have configured for your Unify application.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/vault/authorize/{{$parameter[\"service_id\"]}}/{{$parameter[\"application_id\"]}}"
						}
					}
				},
				{
					"name": "Connections Callback",
					"value": "Connections Callback",
					"action": "Callback",
					"description": "This endpoint gets called after the triggering the authorize flow.\n\nCallback links need a state and code parameter to verify the validity of the request.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/vault/callback"
						}
					}
				},
				{
					"name": "Connections All",
					"value": "Connections All",
					"action": "Get all connections",
					"description": "This endpoint includes all the configured integrations and contains the required assets\nto build an integrations page where your users can install integrations.\nOAuth2 supported integrations will contain authorize and revoke links to handle the authentication flows.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/vault/connections"
						}
					}
				},
				{
					"name": "Connections Delete",
					"value": "Connections Delete",
					"action": "Deletes a connection",
					"description": "Deletes a connection",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/vault/connections/{{$parameter[\"unified_api\"]}}/{{$parameter[\"service_id\"]}}"
						}
					}
				},
				{
					"name": "Connections One",
					"value": "Connections One",
					"action": "Get connection",
					"description": "Get a connection",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/vault/connections/{{$parameter[\"unified_api\"]}}/{{$parameter[\"service_id\"]}}"
						}
					}
				},
				{
					"name": "Connections Update",
					"value": "Connections Update",
					"action": "Update connection",
					"description": "Update a connection",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/vault/connections/{{$parameter[\"unified_api\"]}}/{{$parameter[\"service_id\"]}}"
						}
					}
				},
				{
					"name": "Connections Add",
					"value": "Connections Add",
					"action": "Create connection",
					"description": "Create an authorized connection\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/vault/connections/{{$parameter[\"unified_api\"]}}/{{$parameter[\"service_id\"]}}"
						}
					}
				},
				{
					"name": "Connections Import",
					"value": "Connections Import",
					"action": "Import connection",
					"description": "Import an authorized connection.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/vault/connections/{{$parameter[\"unified_api\"]}}/{{$parameter[\"service_id\"]}}/import"
						}
					}
				},
				{
					"name": "Connections Token",
					"value": "Connections Token",
					"action": "Get Access Token",
					"description": "Get an access token for a connection and store it in Vault. Currently only supported for connections with the client_credentials OAuth grant type.\n\nNote that the access token will not be returned in the response. A 200 response code indicates a valid access token was stored on the connection.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/vault/connections/{{$parameter[\"unified_api\"]}}/{{$parameter[\"service_id\"]}}/token"
						}
					}
				},
				{
					"name": "Connection Settings All",
					"value": "Connection Settings All",
					"action": "Get resource settings",
					"description": "This endpoint returns custom settings and their defaults required by connection for a given resource.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/vault/connections/{{$parameter[\"unified_api\"]}}/{{$parameter[\"service_id\"]}}/{{$parameter[\"resource\"]}}/config"
						}
					}
				},
				{
					"name": "Connection Settings Update",
					"value": "Connection Settings Update",
					"action": "Update settings",
					"description": "Update default values for a connection's resource settings",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/vault/connections/{{$parameter[\"unified_api\"]}}/{{$parameter[\"service_id\"]}}/{{$parameter[\"resource\"]}}/config"
						}
					}
				},
				{
					"name": "Connections Revoke",
					"value": "Connections Revoke",
					"action": "Revoke connection",
					"description": "__In most cases the authorize link is provided in the ``/connections`` endpoint. Normally you don't need to manually generate these links.__\n\nUse this endpoint to revoke an existing OAuth connector.\n\nAuth links will have a state parameter included to verify the validity of the request. This is the url your users will use to activate OAuth supported integration providers.\n\nVault handles the complete revoke flow for you and will redirect you to the dynamic redirect uri you have appended to the url in case this is missing the default redirect uri you have configured for your Unify application.\n",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/vault/revoke/{{$parameter[\"service_id\"]}}/{{$parameter[\"application_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /vault/authorize/{service_id}/{application_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Authorize"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"required": true,
			"description": "Service ID of the resource to return",
			"default": "pipedrive",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Authorize"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "application_id",
			"required": true,
			"description": "Application ID of the resource to return",
			"default": "dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Authorize"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"required": true,
			"description": "An opaque value the applications adds to the initial request that the authorization server includes when redirecting the back to the application. This value must be used by the application to prevent CSRF attacks.",
			"default": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb25zdW1lcl9pZCI6InRlc3RfdXNlcl9pZCIsInVuaWZpZWRfYXBpIjoiZGVmYXVsdCIsInNlcnZpY2VfaWQiOiJ0ZWFtbGVhZGVyIiwiYXBwbGljYXRpb25faWQiOiIxMTExIiwiaWF0IjoxNjIyMTI2Nzg3fQ.97_pn1UAXc7mctXBdr15czUNO1jjdQ9sJUOIE_Myzbk",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Authorize"
					]
				}
			}
		},
		{
			"displayName": "Redirect Uri",
			"name": "redirect_uri",
			"required": true,
			"description": "URL to redirect back to after authorization. When left empty the default configured redirect uri will be used.",
			"default": "http://example.com/integrations",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "redirect_uri",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Authorize"
					]
				}
			}
		},
		{
			"displayName": "Scope",
			"name": "scope",
			"description": "One or more OAuth scopes to request from the connector. OAuth scopes control the set of resources and operations that are allowed after authorization. Refer to the connector's documentation for the available scopes.",
			"default": [
				"openid",
				"leads:write",
				"profile:read"
			],
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "scope",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Authorize"
					]
				}
			}
		},
		{
			"displayName": "GET /vault/callback",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Callback"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"required": true,
			"description": "An opaque value the applications adds to the initial request that the authorization server includes when redirecting the back to the application. This value must be used by the application to prevent CSRF attacks.",
			"default": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb25zdW1lcl9pZCI6InRlc3RfdXNlcl9pZCIsInVuaWZpZWRfYXBpIjoiZGVmYXVsdCIsInNlcnZpY2VfaWQiOiJ0ZWFtbGVhZGVyIiwiYXBwbGljYXRpb25faWQiOiIxMTExIiwiaWF0IjoxNjIyMTI2Nzg3fQ.97_pn1UAXc7mctXBdr15czUNO1jjdQ9sJUOIE_Myzbk",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Callback"
					]
				}
			}
		},
		{
			"displayName": "Code",
			"name": "code",
			"required": true,
			"description": "An authorization code from the connector which Apideck Vault will later exchange for an access token.",
			"default": "g0ZGZmNjVmOWI",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "code",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Callback"
					]
				}
			}
		},
		{
			"displayName": "GET /vault/connections",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections All"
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
						"Connections"
					],
					"operation": [
						"Connections All"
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
						"Connections"
					],
					"operation": [
						"Connections All"
					]
				}
			}
		},
		{
			"displayName": "API",
			"name": "api",
			"description": "Scope results to Unified API",
			"default": "crm",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections All"
					]
				}
			}
		},
		{
			"displayName": "Configured",
			"name": "configured",
			"description": "Scopes results to connections that have been configured or not",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "configured",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections All"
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
						"Connections"
					],
					"operation": [
						"Connections All"
					]
				}
			}
		},
		{
			"displayName": "DELETE /vault/connections/{unified_api}/{service_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Delete"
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
						"Connections"
					],
					"operation": [
						"Connections Delete"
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
						"Connections"
					],
					"operation": [
						"Connections Delete"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"required": true,
			"description": "Service ID of the resource to return",
			"default": "pipedrive",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Delete"
					]
				}
			}
		},
		{
			"displayName": "Unified API",
			"name": "unified_api",
			"required": true,
			"description": "Unified API",
			"default": "crm",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Delete"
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
						"Connections"
					],
					"operation": [
						"Connections Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /vault/connections/{unified_api}/{service_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections One"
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
						"Connections"
					],
					"operation": [
						"Connections One"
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
						"Connections"
					],
					"operation": [
						"Connections One"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"required": true,
			"description": "Service ID of the resource to return",
			"default": "pipedrive",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections One"
					]
				}
			}
		},
		{
			"displayName": "Unified API",
			"name": "unified_api",
			"required": true,
			"description": "Unified API",
			"default": "crm",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections One"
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
						"Connections"
					],
					"operation": [
						"Connections One"
					]
				}
			}
		},
		{
			"displayName": "PATCH /vault/connections/{unified_api}/{service_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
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
						"Connections"
					],
					"operation": [
						"Connections Update"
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
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"required": true,
			"description": "Service ID of the resource to return",
			"default": "pipedrive",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Unified API",
			"name": "unified_api",
			"required": true,
			"description": "Unified API",
			"default": "crm",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Auth Type",
			"name": "auth_type",
			"type": "options",
			"default": "oauth2",
			"description": "Type of authorization used by the connector",
			"options": [
				{
					"name": "OAuth 2",
					"value": "oauth2"
				},
				{
					"name": "API Key",
					"value": "apiKey"
				},
				{
					"name": "Basic",
					"value": "basic"
				},
				{
					"name": "Custom",
					"value": "custom"
				},
				{
					"name": "None",
					"value": "none"
				}
			],
			"routing": {
				"send": {
					"property": "auth_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Authorize URL",
			"name": "authorize_url",
			"type": "string",
			"default": "https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>",
			"description": "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
			"routing": {
				"send": {
					"property": "authorize_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Configurable Resources",
			"name": "configurable_resources",
			"type": "json",
			"default": "[\n  \"opportunities\",\n  \"companies\",\n  \"contacts\",\n  \"leads\"\n]",
			"routing": {
				"send": {
					"property": "configurable_resources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Configuration",
			"name": "configuration",
			"type": "json",
			"default": "[\n  {\n    \"defaults\": [\n      {\n        \"id\": \"ProductInterest\",\n        \"options\": [\n          null\n        ],\n        \"target\": \"custom_fields\",\n        \"value\": \"GC5000 series\"\n      }\n    ],\n    \"resource\": \"leads\"\n  }\n]",
			"routing": {
				"send": {
					"property": "configuration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Created At",
			"name": "created_at",
			"type": "number",
			"default": 1615563533390,
			"routing": {
				"send": {
					"property": "created_at",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "boolean",
			"default": true,
			"description": "Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.",
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Form Fields",
			"name": "form_fields",
			"type": "json",
			"default": "[\n  {\n    \"custom_field\": false,\n    \"disabled\": false,\n    \"id\": \"instance_url\",\n    \"label\": \"Instance url\",\n    \"mask\": false,\n    \"placeholder\": \"\",\n    \"required\": true,\n    \"sensitive\": false,\n    \"type\": \"text\",\n    \"value\": \"https://eu28.salesforce.com\"\n  },\n  {\n    \"custom_field\": false,\n    \"disabled\": false,\n    \"id\": \"api_key\",\n    \"label\": \"API Key\",\n    \"mask\": false,\n    \"placeholder\": \"\",\n    \"required\": true,\n    \"sensitive\": true,\n    \"type\": \"text\",\n    \"value\": \"123455677\"\n  }\n]",
			"description": "The settings that are wanted to create a connection.",
			"routing": {
				"send": {
					"property": "form_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Has Guide",
			"name": "has_guide",
			"type": "boolean",
			"default": true,
			"description": "Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).",
			"routing": {
				"send": {
					"property": "has_guide",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Icon",
			"name": "icon",
			"type": "string",
			"default": "https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png",
			"description": "A visual icon of the connection, that will be shown in the Vault",
			"routing": {
				"send": {
					"property": "icon",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "crm+salesforce",
			"description": "The unique identifier of the connection.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Integration State",
			"name": "integration_state",
			"type": "options",
			"default": "configured",
			"description": "The current state of the Integration.",
			"options": [
				{
					"name": "Disabled",
					"value": "disabled"
				},
				{
					"name": "Needs Configuration",
					"value": "needs_configuration"
				},
				{
					"name": "Configured",
					"value": "configured"
				}
			],
			"routing": {
				"send": {
					"property": "integration_state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Logo",
			"name": "logo",
			"type": "string",
			"default": "https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg",
			"description": "The logo of the connection, that will be shown in the Vault",
			"routing": {
				"send": {
					"property": "logo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Metadata",
			"name": "metadata",
			"type": "json",
			"default": "{\n  \"account\": {\n    \"id\": \"c01458a5-7276-41ce-bc19-639906b0450a\",\n    \"name\": \"My Company\"\n  },\n  \"plan\": \"enterprise\"\n}",
			"description": "Attach your own consumer specific metadata",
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
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "Salesforce",
			"description": "The name of the connection",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "OAuth Grant Type",
			"name": "oauth_grant_type",
			"type": "options",
			"default": "authorization_code",
			"description": "OAuth grant type used by the connector. More info: https://oauth.net/2/grant-types",
			"options": [
				{
					"name": "Authorization Code",
					"value": "authorization_code"
				},
				{
					"name": "Client Credentials",
					"value": "client_credentials"
				},
				{
					"name": "Password",
					"value": "password"
				}
			],
			"routing": {
				"send": {
					"property": "oauth_grant_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Resource Schema Support",
			"name": "resource_schema_support",
			"type": "json",
			"default": "[\n  \"leads\"\n]",
			"routing": {
				"send": {
					"property": "resource_schema_support",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Resource Settings Support",
			"name": "resource_settings_support",
			"type": "json",
			"default": "[\n  \"leads\"\n]",
			"routing": {
				"send": {
					"property": "resource_settings_support",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Revoke URL",
			"name": "revoke_url",
			"type": "string",
			"default": "https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>",
			"description": "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
			"routing": {
				"send": {
					"property": "revoke_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"type": "string",
			"default": "salesforce",
			"description": "The ID of the service this connection belongs to.",
			"routing": {
				"send": {
					"property": "service_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"api_key\": \"12345xxxxxx\",\n  \"instance_url\": \"https://eu28.salesforce.com\"\n}",
			"description": "Connection settings. Values will persist to `form_fields` with corresponding id",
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
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Settings Required For Authorization",
			"name": "settings_required_for_authorization",
			"type": "json",
			"default": "[\n  \"client_id\",\n  \"client_secret\"\n]",
			"description": "List of settings that are required to be configured on integration before authorization can occur",
			"routing": {
				"send": {
					"property": "settings_required_for_authorization",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "authorized",
			"description": "[Connection state flow](#section/Connection-state)",
			"options": [
				{
					"name": "Available",
					"value": "available"
				},
				{
					"name": "Callable",
					"value": "callable"
				},
				{
					"name": "Added",
					"value": "added"
				},
				{
					"name": "Authorized",
					"value": "authorized"
				},
				{
					"name": "Invalid",
					"value": "invalid"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "live",
			"description": "Status of the connection.",
			"options": [
				{
					"name": "Live",
					"value": "live"
				},
				{
					"name": "Upcoming",
					"value": "upcoming"
				},
				{
					"name": "Requested",
					"value": "requested"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Subscriptions",
			"name": "subscriptions",
			"type": "json",
			"default": "[\n  {\n    \"created_at\": \"2020-10-01T12:00:00.000Z\",\n    \"downstream_event_types\": [\n      \"contacts.CREATED\"\n    ],\n    \"downstream_id\": \"5f5f5f5f5f5f5f5f5f5f5f5f\",\n    \"execute_url\": \"https://unify.apideck.com/webhook/w/{lookupIdToken}/{serviceId}?e={downstreamEventType}\",\n    \"unify_event_types\": [\n      \"crm.contact.created\"\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "subscriptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Tag Line",
			"name": "tag_line",
			"type": "string",
			"default": "CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.",
			"routing": {
				"send": {
					"property": "tag_line",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Unified API",
			"name": "unified_api",
			"type": "string",
			"default": "crm",
			"description": "The unified API category where the connection belongs to.",
			"routing": {
				"send": {
					"property": "unified_api",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Updated At",
			"name": "updated_at",
			"type": "number",
			"default": 1616662325753,
			"routing": {
				"send": {
					"property": "updated_at",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Validation Support",
			"name": "validation_support",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "validation_support",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "Website",
			"name": "website",
			"type": "string",
			"default": "https://www.salesforce.com",
			"description": "The website URL of the connection",
			"routing": {
				"send": {
					"property": "website",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Update"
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
						"Connections"
					],
					"operation": [
						"Connections Update"
					]
				}
			}
		},
		{
			"displayName": "POST /vault/connections/{unified_api}/{service_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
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
						"Connections"
					],
					"operation": [
						"Connections Add"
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
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"required": true,
			"description": "Service ID of the resource to return",
			"default": "pipedrive",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Unified API",
			"name": "unified_api",
			"required": true,
			"description": "Unified API",
			"default": "crm",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Auth Type",
			"name": "auth_type",
			"type": "options",
			"default": "oauth2",
			"description": "Type of authorization used by the connector",
			"options": [
				{
					"name": "OAuth 2",
					"value": "oauth2"
				},
				{
					"name": "API Key",
					"value": "apiKey"
				},
				{
					"name": "Basic",
					"value": "basic"
				},
				{
					"name": "Custom",
					"value": "custom"
				},
				{
					"name": "None",
					"value": "none"
				}
			],
			"routing": {
				"send": {
					"property": "auth_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Authorize URL",
			"name": "authorize_url",
			"type": "string",
			"default": "https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>",
			"description": "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
			"routing": {
				"send": {
					"property": "authorize_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Configurable Resources",
			"name": "configurable_resources",
			"type": "json",
			"default": "[\n  \"opportunities\",\n  \"companies\",\n  \"contacts\",\n  \"leads\"\n]",
			"routing": {
				"send": {
					"property": "configurable_resources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Configuration",
			"name": "configuration",
			"type": "json",
			"default": "[\n  {\n    \"defaults\": [\n      {\n        \"id\": \"ProductInterest\",\n        \"options\": [\n          null\n        ],\n        \"target\": \"custom_fields\",\n        \"value\": \"GC5000 series\"\n      }\n    ],\n    \"resource\": \"leads\"\n  }\n]",
			"routing": {
				"send": {
					"property": "configuration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Created At",
			"name": "created_at",
			"type": "number",
			"default": 1615563533390,
			"routing": {
				"send": {
					"property": "created_at",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "boolean",
			"default": true,
			"description": "Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.",
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Form Fields",
			"name": "form_fields",
			"type": "json",
			"default": "[\n  {\n    \"custom_field\": false,\n    \"disabled\": false,\n    \"id\": \"instance_url\",\n    \"label\": \"Instance url\",\n    \"mask\": false,\n    \"placeholder\": \"\",\n    \"required\": true,\n    \"sensitive\": false,\n    \"type\": \"text\",\n    \"value\": \"https://eu28.salesforce.com\"\n  },\n  {\n    \"custom_field\": false,\n    \"disabled\": false,\n    \"id\": \"api_key\",\n    \"label\": \"API Key\",\n    \"mask\": false,\n    \"placeholder\": \"\",\n    \"required\": true,\n    \"sensitive\": true,\n    \"type\": \"text\",\n    \"value\": \"123455677\"\n  }\n]",
			"description": "The settings that are wanted to create a connection.",
			"routing": {
				"send": {
					"property": "form_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Has Guide",
			"name": "has_guide",
			"type": "boolean",
			"default": true,
			"description": "Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).",
			"routing": {
				"send": {
					"property": "has_guide",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Icon",
			"name": "icon",
			"type": "string",
			"default": "https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png",
			"description": "A visual icon of the connection, that will be shown in the Vault",
			"routing": {
				"send": {
					"property": "icon",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "crm+salesforce",
			"description": "The unique identifier of the connection.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Integration State",
			"name": "integration_state",
			"type": "options",
			"default": "configured",
			"description": "The current state of the Integration.",
			"options": [
				{
					"name": "Disabled",
					"value": "disabled"
				},
				{
					"name": "Needs Configuration",
					"value": "needs_configuration"
				},
				{
					"name": "Configured",
					"value": "configured"
				}
			],
			"routing": {
				"send": {
					"property": "integration_state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Logo",
			"name": "logo",
			"type": "string",
			"default": "https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg",
			"description": "The logo of the connection, that will be shown in the Vault",
			"routing": {
				"send": {
					"property": "logo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Metadata",
			"name": "metadata",
			"type": "json",
			"default": "{\n  \"account\": {\n    \"id\": \"c01458a5-7276-41ce-bc19-639906b0450a\",\n    \"name\": \"My Company\"\n  },\n  \"plan\": \"enterprise\"\n}",
			"description": "Attach your own consumer specific metadata",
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
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "Salesforce",
			"description": "The name of the connection",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "OAuth Grant Type",
			"name": "oauth_grant_type",
			"type": "options",
			"default": "authorization_code",
			"description": "OAuth grant type used by the connector. More info: https://oauth.net/2/grant-types",
			"options": [
				{
					"name": "Authorization Code",
					"value": "authorization_code"
				},
				{
					"name": "Client Credentials",
					"value": "client_credentials"
				},
				{
					"name": "Password",
					"value": "password"
				}
			],
			"routing": {
				"send": {
					"property": "oauth_grant_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Resource Schema Support",
			"name": "resource_schema_support",
			"type": "json",
			"default": "[\n  \"leads\"\n]",
			"routing": {
				"send": {
					"property": "resource_schema_support",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Resource Settings Support",
			"name": "resource_settings_support",
			"type": "json",
			"default": "[\n  \"leads\"\n]",
			"routing": {
				"send": {
					"property": "resource_settings_support",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Revoke URL",
			"name": "revoke_url",
			"type": "string",
			"default": "https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>",
			"description": "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
			"routing": {
				"send": {
					"property": "revoke_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"type": "string",
			"default": "salesforce",
			"description": "The ID of the service this connection belongs to.",
			"routing": {
				"send": {
					"property": "service_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"api_key\": \"12345xxxxxx\",\n  \"instance_url\": \"https://eu28.salesforce.com\"\n}",
			"description": "Connection settings. Values will persist to `form_fields` with corresponding id",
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
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Settings Required For Authorization",
			"name": "settings_required_for_authorization",
			"type": "json",
			"default": "[\n  \"client_id\",\n  \"client_secret\"\n]",
			"description": "List of settings that are required to be configured on integration before authorization can occur",
			"routing": {
				"send": {
					"property": "settings_required_for_authorization",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "authorized",
			"description": "[Connection state flow](#section/Connection-state)",
			"options": [
				{
					"name": "Available",
					"value": "available"
				},
				{
					"name": "Callable",
					"value": "callable"
				},
				{
					"name": "Added",
					"value": "added"
				},
				{
					"name": "Authorized",
					"value": "authorized"
				},
				{
					"name": "Invalid",
					"value": "invalid"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "live",
			"description": "Status of the connection.",
			"options": [
				{
					"name": "Live",
					"value": "live"
				},
				{
					"name": "Upcoming",
					"value": "upcoming"
				},
				{
					"name": "Requested",
					"value": "requested"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Subscriptions",
			"name": "subscriptions",
			"type": "json",
			"default": "[\n  {\n    \"created_at\": \"2020-10-01T12:00:00.000Z\",\n    \"downstream_event_types\": [\n      \"contacts.CREATED\"\n    ],\n    \"downstream_id\": \"5f5f5f5f5f5f5f5f5f5f5f5f\",\n    \"execute_url\": \"https://unify.apideck.com/webhook/w/{lookupIdToken}/{serviceId}?e={downstreamEventType}\",\n    \"unify_event_types\": [\n      \"crm.contact.created\"\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "subscriptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Tag Line",
			"name": "tag_line",
			"type": "string",
			"default": "CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.",
			"routing": {
				"send": {
					"property": "tag_line",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Unified API",
			"name": "unified_api",
			"type": "string",
			"default": "crm",
			"description": "The unified API category where the connection belongs to.",
			"routing": {
				"send": {
					"property": "unified_api",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Updated At",
			"name": "updated_at",
			"type": "number",
			"default": 1616662325753,
			"routing": {
				"send": {
					"property": "updated_at",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Validation Support",
			"name": "validation_support",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "validation_support",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "Website",
			"name": "website",
			"type": "string",
			"default": "https://www.salesforce.com",
			"description": "The website URL of the connection",
			"routing": {
				"send": {
					"property": "website",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Add"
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
						"Connections"
					],
					"operation": [
						"Connections Add"
					]
				}
			}
		},
		{
			"displayName": "POST /vault/connections/{unified_api}/{service_id}/import",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Import"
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
						"Connections"
					],
					"operation": [
						"Connections Import"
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
						"Connections"
					],
					"operation": [
						"Connections Import"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"required": true,
			"description": "Service ID of the resource to return",
			"default": "pipedrive",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Import"
					]
				}
			}
		},
		{
			"displayName": "Unified API",
			"name": "unified_api",
			"required": true,
			"description": "Unified API",
			"default": "crm",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Import"
					]
				}
			}
		},
		{
			"displayName": "Credentials",
			"name": "credentials",
			"type": "json",
			"default": "{\n  \"access_token\": \"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c\",\n  \"refresh_token\": \"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.cThIIoDvwdueQB468K5xDc5633seEFoqwxjF_xSJyQQ\"\n}",
			"routing": {
				"send": {
					"property": "credentials",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Import"
					]
				}
			}
		},
		{
			"displayName": "Metadata",
			"name": "metadata",
			"type": "json",
			"default": "{\n  \"account\": {\n    \"id\": \"c01458a5-7276-41ce-bc19-639906b0450a\",\n    \"name\": \"My Company\"\n  },\n  \"plan\": \"enterprise\"\n}",
			"description": "Attach your own consumer specific metadata",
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
						"Connections"
					],
					"operation": [
						"Connections Import"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"instance_url\": \"https://eu28.salesforce.com\"\n}",
			"description": "Connection settings. Values will persist to `form_fields` with corresponding id",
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
						"Connections"
					],
					"operation": [
						"Connections Import"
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
						"Connections"
					],
					"operation": [
						"Connections Import"
					]
				}
			}
		},
		{
			"displayName": "POST /vault/connections/{unified_api}/{service_id}/token",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Token"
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
						"Connections"
					],
					"operation": [
						"Connections Token"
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
						"Connections"
					],
					"operation": [
						"Connections Token"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"required": true,
			"description": "Service ID of the resource to return",
			"default": "pipedrive",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Token"
					]
				}
			}
		},
		{
			"displayName": "Unified API",
			"name": "unified_api",
			"required": true,
			"description": "Unified API",
			"default": "crm",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Token"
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
						"Connections"
					],
					"operation": [
						"Connections Token"
					]
				}
			}
		},
		{
			"displayName": "GET /vault/connections/{unified_api}/{service_id}/{resource}/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings All"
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
						"Connections"
					],
					"operation": [
						"Connection Settings All"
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
						"Connections"
					],
					"operation": [
						"Connection Settings All"
					]
				}
			}
		},
		{
			"displayName": "Unified API",
			"name": "unified_api",
			"required": true,
			"description": "Unified API",
			"default": "crm",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings All"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"required": true,
			"description": "Service ID of the resource to return",
			"default": "pipedrive",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings All"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "Resource Name",
			"default": "leads",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings All"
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
						"Connections"
					],
					"operation": [
						"Connection Settings All"
					]
				}
			}
		},
		{
			"displayName": "PATCH /vault/connections/{unified_api}/{service_id}/{resource}/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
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
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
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
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"required": true,
			"description": "Service ID of the resource to return",
			"default": "pipedrive",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Unified API",
			"name": "unified_api",
			"required": true,
			"description": "Unified API",
			"default": "crm",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Resource",
			"name": "resource",
			"required": true,
			"description": "Resource Name",
			"default": "leads",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Auth Type",
			"name": "auth_type",
			"type": "options",
			"default": "oauth2",
			"description": "Type of authorization used by the connector",
			"options": [
				{
					"name": "OAuth 2",
					"value": "oauth2"
				},
				{
					"name": "API Key",
					"value": "apiKey"
				},
				{
					"name": "Basic",
					"value": "basic"
				},
				{
					"name": "Custom",
					"value": "custom"
				},
				{
					"name": "None",
					"value": "none"
				}
			],
			"routing": {
				"send": {
					"property": "auth_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Authorize URL",
			"name": "authorize_url",
			"type": "string",
			"default": "https://unify.apideck.com/vault/authorize/salesforce/<application-id>?state=<state>",
			"description": "The OAuth redirect URI. Redirect your users to this URI to let them authorize your app in the connector's UI. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
			"routing": {
				"send": {
					"property": "authorize_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Configurable Resources",
			"name": "configurable_resources",
			"type": "json",
			"default": "[\n  \"opportunities\",\n  \"companies\",\n  \"contacts\",\n  \"leads\"\n]",
			"routing": {
				"send": {
					"property": "configurable_resources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Configuration",
			"name": "configuration",
			"type": "json",
			"default": "[\n  {\n    \"defaults\": [\n      {\n        \"id\": \"ProductInterest\",\n        \"options\": [\n          null\n        ],\n        \"target\": \"custom_fields\",\n        \"value\": \"GC5000 series\"\n      }\n    ],\n    \"resource\": \"leads\"\n  }\n]",
			"routing": {
				"send": {
					"property": "configuration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Created At",
			"name": "created_at",
			"type": "number",
			"default": 1615563533390,
			"routing": {
				"send": {
					"property": "created_at",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Enabled",
			"name": "enabled",
			"type": "boolean",
			"default": true,
			"description": "Whether the connection is enabled or not. You can enable or disable a connection using the Update Connection API.",
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Form Fields",
			"name": "form_fields",
			"type": "json",
			"default": "[\n  {\n    \"custom_field\": false,\n    \"disabled\": false,\n    \"id\": \"instance_url\",\n    \"label\": \"Instance url\",\n    \"mask\": false,\n    \"placeholder\": \"\",\n    \"required\": true,\n    \"sensitive\": false,\n    \"type\": \"text\",\n    \"value\": \"https://eu28.salesforce.com\"\n  },\n  {\n    \"custom_field\": false,\n    \"disabled\": false,\n    \"id\": \"api_key\",\n    \"label\": \"API Key\",\n    \"mask\": false,\n    \"placeholder\": \"\",\n    \"required\": true,\n    \"sensitive\": true,\n    \"type\": \"text\",\n    \"value\": \"123455677\"\n  }\n]",
			"description": "The settings that are wanted to create a connection.",
			"routing": {
				"send": {
					"property": "form_fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Has Guide",
			"name": "has_guide",
			"type": "boolean",
			"default": true,
			"description": "Whether the connector has a guide available in the developer docs or not (https://docs.apideck.com/connectors/{service_id}/docs/consumer+connection).",
			"routing": {
				"send": {
					"property": "has_guide",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Icon",
			"name": "icon",
			"type": "string",
			"default": "https://res.cloudinary.com/apideck/image/upload/v1529456047/catalog/salesforce/icon128x128.png",
			"description": "A visual icon of the connection, that will be shown in the Vault",
			"routing": {
				"send": {
					"property": "icon",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "crm+salesforce",
			"description": "The unique identifier of the connection.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Integration State",
			"name": "integration_state",
			"type": "options",
			"default": "configured",
			"description": "The current state of the Integration.",
			"options": [
				{
					"name": "Disabled",
					"value": "disabled"
				},
				{
					"name": "Needs Configuration",
					"value": "needs_configuration"
				},
				{
					"name": "Configured",
					"value": "configured"
				}
			],
			"routing": {
				"send": {
					"property": "integration_state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Logo",
			"name": "logo",
			"type": "string",
			"default": "https://c1.sfdcstatic.com/content/dam/web/en_us/www/images/home/logo-salesforce-m.svg",
			"description": "The logo of the connection, that will be shown in the Vault",
			"routing": {
				"send": {
					"property": "logo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Metadata",
			"name": "metadata",
			"type": "json",
			"default": "{\n  \"account\": {\n    \"id\": \"c01458a5-7276-41ce-bc19-639906b0450a\",\n    \"name\": \"My Company\"\n  },\n  \"plan\": \"enterprise\"\n}",
			"description": "Attach your own consumer specific metadata",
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
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "Salesforce",
			"description": "The name of the connection",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "OAuth Grant Type",
			"name": "oauth_grant_type",
			"type": "options",
			"default": "authorization_code",
			"description": "OAuth grant type used by the connector. More info: https://oauth.net/2/grant-types",
			"options": [
				{
					"name": "Authorization Code",
					"value": "authorization_code"
				},
				{
					"name": "Client Credentials",
					"value": "client_credentials"
				},
				{
					"name": "Password",
					"value": "password"
				}
			],
			"routing": {
				"send": {
					"property": "oauth_grant_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Resource Schema Support",
			"name": "resource_schema_support",
			"type": "json",
			"default": "[\n  \"leads\"\n]",
			"routing": {
				"send": {
					"property": "resource_schema_support",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Resource Settings Support",
			"name": "resource_settings_support",
			"type": "json",
			"default": "[\n  \"leads\"\n]",
			"routing": {
				"send": {
					"property": "resource_settings_support",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Revoke URL",
			"name": "revoke_url",
			"type": "string",
			"default": "https://unify.apideck.com/vault/revoke/salesforce/<application-id>?state=<state>",
			"description": "The OAuth revoke URI. Redirect your users to this URI to revoke this connection. Before you can use this URI, you must add `redirect_uri` as a query parameter. Your users will be redirected to this `redirect_uri` after they granted access to your app in the connector's UI.",
			"routing": {
				"send": {
					"property": "revoke_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"type": "string",
			"default": "salesforce",
			"description": "The ID of the service this connection belongs to.",
			"routing": {
				"send": {
					"property": "service_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Settings",
			"name": "settings",
			"type": "json",
			"default": "{\n  \"api_key\": \"12345xxxxxx\",\n  \"instance_url\": \"https://eu28.salesforce.com\"\n}",
			"description": "Connection settings. Values will persist to `form_fields` with corresponding id",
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
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Settings Required For Authorization",
			"name": "settings_required_for_authorization",
			"type": "json",
			"default": "[\n  \"client_id\",\n  \"client_secret\"\n]",
			"description": "List of settings that are required to be configured on integration before authorization can occur",
			"routing": {
				"send": {
					"property": "settings_required_for_authorization",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"type": "options",
			"default": "authorized",
			"description": "[Connection state flow](#section/Connection-state)",
			"options": [
				{
					"name": "Available",
					"value": "available"
				},
				{
					"name": "Callable",
					"value": "callable"
				},
				{
					"name": "Added",
					"value": "added"
				},
				{
					"name": "Authorized",
					"value": "authorized"
				},
				{
					"name": "Invalid",
					"value": "invalid"
				}
			],
			"routing": {
				"send": {
					"property": "state",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "live",
			"description": "Status of the connection.",
			"options": [
				{
					"name": "Live",
					"value": "live"
				},
				{
					"name": "Upcoming",
					"value": "upcoming"
				},
				{
					"name": "Requested",
					"value": "requested"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Subscriptions",
			"name": "subscriptions",
			"type": "json",
			"default": "[\n  {\n    \"created_at\": \"2020-10-01T12:00:00.000Z\",\n    \"downstream_event_types\": [\n      \"contacts.CREATED\"\n    ],\n    \"downstream_id\": \"5f5f5f5f5f5f5f5f5f5f5f5f\",\n    \"execute_url\": \"https://unify.apideck.com/webhook/w/{lookupIdToken}/{serviceId}?e={downstreamEventType}\",\n    \"unify_event_types\": [\n      \"crm.contact.created\"\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "subscriptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Tag Line",
			"name": "tag_line",
			"type": "string",
			"default": "CRM software solutions and enterprise cloud computing from Salesforce, the leader in customer relationship management (CRM) and PaaS. Free 30 day trial.",
			"routing": {
				"send": {
					"property": "tag_line",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Unified API",
			"name": "unified_api",
			"type": "string",
			"default": "crm",
			"description": "The unified API category where the connection belongs to.",
			"routing": {
				"send": {
					"property": "unified_api",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Updated At",
			"name": "updated_at",
			"type": "number",
			"default": 1616662325753,
			"routing": {
				"send": {
					"property": "updated_at",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Validation Support",
			"name": "validation_support",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "validation_support",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "Website",
			"name": "website",
			"type": "string",
			"default": "https://www.salesforce.com",
			"description": "The website URL of the connection",
			"routing": {
				"send": {
					"property": "website",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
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
						"Connections"
					],
					"operation": [
						"Connection Settings Update"
					]
				}
			}
		},
		{
			"displayName": "GET /vault/revoke/{service_id}/{application_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Revoke"
					]
				}
			}
		},
		{
			"displayName": "Service ID",
			"name": "service_id",
			"required": true,
			"description": "Service ID of the resource to return",
			"default": "pipedrive",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Revoke"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "application_id",
			"required": true,
			"description": "Application ID of the resource to return",
			"default": "dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Revoke"
					]
				}
			}
		},
		{
			"displayName": "State",
			"name": "state",
			"required": true,
			"description": "An opaque value the applications adds to the initial request that the authorization server includes when redirecting the back to the application. This value must be used by the application to prevent CSRF attacks.",
			"default": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjb25zdW1lcl9pZCI6InRlc3RfdXNlcl9pZCIsInVuaWZpZWRfYXBpIjoiZGVmYXVsdCIsInNlcnZpY2VfaWQiOiJ0ZWFtbGVhZGVyIiwiYXBwbGljYXRpb25faWQiOiIxMTExIiwiaWF0IjoxNjIyMTI2Nzg3fQ.97_pn1UAXc7mctXBdr15czUNO1jjdQ9sJUOIE_Myzbk",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "state",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Revoke"
					]
				}
			}
		},
		{
			"displayName": "Redirect Uri",
			"name": "redirect_uri",
			"required": true,
			"description": "URL to redirect back to after authorization. When left empty the default configured redirect uri will be used.",
			"default": "http://example.com/integrations",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "redirect_uri",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Connections"
					],
					"operation": [
						"Connections Revoke"
					]
				}
			}
		},
];
