import type { INodeProperties } from 'n8n-workflow';

export const administrativeDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					]
				}
			},
			"options": [
				{
					"name": "Doctors List",
					"value": "Doctors List",
					"action": "Doctors List",
					"description": "Retrieve or search doctors within practice group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/doctors"
						}
					}
				},
				{
					"name": "Doctors Read",
					"value": "Doctors Read",
					"action": "Doctors Read",
					"description": "Retrieve an existing dcotor",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/doctors/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "User Groups List",
					"value": "User Groups List",
					"action": "User Groups List",
					"description": "Retrieve or search user groups",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/user_groups"
						}
					}
				},
				{
					"name": "User Groups Read",
					"value": "User Groups Read",
					"action": "User Groups Read",
					"description": "Retrieve an existing user group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/user_groups/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Users List",
					"value": "Users List",
					"action": "Users List",
					"description": "Retrieve or search users, `/api/users/current` can be used to identify logged in user, it will redirect to `/api/users/{current_user_id}`",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/users"
						}
					}
				},
				{
					"name": "Users Read",
					"value": "Users Read",
					"action": "Users Read",
					"description": "Retrieve an existing user, `/api/users/current` can be used to identify logged in user, it will redirect to `/api/users/{current_user_id}`",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/users/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/doctors",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"Doctors List"
					]
				}
			}
		},
		{
			"displayName": "Cursor",
			"name": "cursor",
			"default": "",
			"type": "string",
			"description": "The pagination cursor value.",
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
						"Administrative"
					],
					"operation": [
						"Doctors List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"default": 0,
			"type": "number",
			"description": "Number of results to return per page.",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"Doctors List"
					]
				}
			}
		},
		{
			"displayName": "Doctor",
			"name": "doctor",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "doctor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"Doctors List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/doctors/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"Doctors Read"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": "",
			"type": "string",
			"description": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"Doctors Read"
					]
				}
			}
		},
		{
			"displayName": "Doctor",
			"name": "doctor",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "doctor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"Doctors Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/user_groups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"User Groups List"
					]
				}
			}
		},
		{
			"displayName": "Cursor",
			"name": "cursor",
			"default": "",
			"type": "string",
			"description": "The pagination cursor value.",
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
						"Administrative"
					],
					"operation": [
						"User Groups List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"default": 0,
			"type": "number",
			"description": "Number of results to return per page.",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"User Groups List"
					]
				}
			}
		},
		{
			"displayName": "Doctor",
			"name": "doctor",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "doctor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"User Groups List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/user_groups/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"User Groups Read"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": "",
			"type": "string",
			"description": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"User Groups Read"
					]
				}
			}
		},
		{
			"displayName": "Doctor",
			"name": "doctor",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "doctor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"User Groups Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/users",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"Users List"
					]
				}
			}
		},
		{
			"displayName": "Cursor",
			"name": "cursor",
			"default": "",
			"type": "string",
			"description": "The pagination cursor value.",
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
						"Administrative"
					],
					"operation": [
						"Users List"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"default": 0,
			"type": "number",
			"description": "Number of results to return per page.",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"Users List"
					]
				}
			}
		},
		{
			"displayName": "Doctor",
			"name": "doctor",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "doctor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"Users List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/users/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"Users Read"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": "",
			"type": "string",
			"description": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"Users Read"
					]
				}
			}
		},
		{
			"displayName": "Doctor",
			"name": "doctor",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "doctor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Administrative"
					],
					"operation": [
						"Users Read"
					]
				}
			}
		},
];
