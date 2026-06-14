import type { INodeProperties } from 'n8n-workflow';

export const practiceManagementDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					]
				}
			},
			"options": [
				{
					"name": "Inventory Categories List",
					"value": "Inventory Categories List",
					"action": "Inventory Categories List",
					"description": "Retrieve or search inventory categories",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/inventory_categories"
						}
					}
				},
				{
					"name": "Inventory Categories Read",
					"value": "Inventory Categories Read",
					"action": "Inventory Categories Read",
					"description": "Retrieve an existing inventory category",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/inventory_categories/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Inventory Vaccines List",
					"value": "Inventory Vaccines List",
					"action": "Inventory Vaccines List",
					"description": "Retrieve or search vaccine inventories",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/inventory_vaccines"
						}
					}
				},
				{
					"name": "Inventory Vaccines Create",
					"value": "Inventory Vaccines Create",
					"action": "Inventory Vaccines Create",
					"description": "Create vaccine inventory",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/inventory_vaccines"
						}
					}
				},
				{
					"name": "Inventory Vaccines Read",
					"value": "Inventory Vaccines Read",
					"action": "Inventory Vaccines Read",
					"description": "Retrieve an existing vaccine inventory",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/inventory_vaccines/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Messages List",
					"value": "Messages List",
					"action": "Messages List",
					"description": "Retrieve or search messages in doctor's message center",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/messages"
						}
					}
				},
				{
					"name": "Messages Create",
					"value": "Messages Create",
					"action": "Messages Create",
					"description": "Create messages in doctor's message center",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/messages"
						}
					}
				},
				{
					"name": "Messages Delete",
					"value": "Messages Delete",
					"action": "Messages Delete",
					"description": "Delete an existing message in doctor's message center",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/messages/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Messages Read",
					"value": "Messages Read",
					"action": "Messages Read",
					"description": "Retrieve an existing message in doctor's message center",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/messages/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Messages Partial Update",
					"value": "Messages Partial Update",
					"action": "Messages Partial Update",
					"description": "Update an existing message in doctor's message center",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/messages/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Messages Update",
					"value": "Messages Update",
					"action": "Messages Update",
					"description": "Update an existing message in doctor's message center",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/messages/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Offices List",
					"value": "Offices List",
					"action": "Offices List",
					"description": "Retrieve or search offices",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/offices"
						}
					}
				},
				{
					"name": "Offices Read",
					"value": "Offices Read",
					"action": "Offices Read",
					"description": "Retrieve an existing office",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/offices/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Offices Partial Update",
					"value": "Offices Partial Update",
					"action": "Offices Partial Update",
					"description": "Update an existing office",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/offices/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Offices Update",
					"value": "Offices Update",
					"action": "Offices Update",
					"description": "Update an existing office",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/offices/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Offices Add Exam Room",
					"value": "Offices Add Exam Room",
					"action": "Offices Add Exam Room",
					"description": "Add an exam room to the office",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/offices/{{$parameter[\"id\"]}}/add_exam_room"
						}
					}
				},
				{
					"name": "Task Categories List",
					"value": "Task Categories List",
					"action": "Task Categories List",
					"description": "Retrieve or search task categories",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/task_categories"
						}
					}
				},
				{
					"name": "Task Categories Create",
					"value": "Task Categories Create",
					"action": "Task Categories Create",
					"description": "Create a task category",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/task_categories"
						}
					}
				},
				{
					"name": "Task Categories Read",
					"value": "Task Categories Read",
					"action": "Task Categories Read",
					"description": "Retrieve an existing task category",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/task_categories/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Task Categories Partial Update",
					"value": "Task Categories Partial Update",
					"action": "Task Categories Partial Update",
					"description": "Update an existing task category",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/task_categories/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Task Categories Update",
					"value": "Task Categories Update",
					"action": "Task Categories Update",
					"description": "Update an existing task category",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/task_categories/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Task Notes List",
					"value": "Task Notes List",
					"action": "Task Notes List",
					"description": "Retrieve or search task notes",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/task_notes"
						}
					}
				},
				{
					"name": "Task Notes Create",
					"value": "Task Notes Create",
					"action": "Task Notes Create",
					"description": "Create a task note",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/task_notes"
						}
					}
				},
				{
					"name": "Task Notes Read",
					"value": "Task Notes Read",
					"action": "Task Notes Read",
					"description": "Retrieve an existing task note",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/task_notes/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Task Notes Partial Update",
					"value": "Task Notes Partial Update",
					"action": "Task Notes Partial Update",
					"description": "Update an existing task note",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/task_notes/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Task Notes Update",
					"value": "Task Notes Update",
					"action": "Task Notes Update",
					"description": "Update an existing task note",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/task_notes/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Task Statuses List",
					"value": "Task Statuses List",
					"action": "Task Statuses List",
					"description": "Retrieve or search task statuses",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/task_statuses"
						}
					}
				},
				{
					"name": "Task Statuses Create",
					"value": "Task Statuses Create",
					"action": "Task Statuses Create",
					"description": "Create a task status",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/task_statuses"
						}
					}
				},
				{
					"name": "Task Statuses Read",
					"value": "Task Statuses Read",
					"action": "Task Statuses Read",
					"description": "Retrieve an existing task status",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/task_statuses/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Task Statuses Partial Update",
					"value": "Task Statuses Partial Update",
					"action": "Task Statuses Partial Update",
					"description": "Update an existing task status",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/task_statuses/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Task Statuses Update",
					"value": "Task Statuses Update",
					"action": "Task Statuses Update",
					"description": "Update an existing task status",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/task_statuses/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Task Templates List",
					"value": "Task Templates List",
					"action": "Task Templates List",
					"description": "Retrieve or search task templates",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/task_templates"
						}
					}
				},
				{
					"name": "Task Templates Create",
					"value": "Task Templates Create",
					"action": "Task Templates Create",
					"description": "Create a task template",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/task_templates"
						}
					}
				},
				{
					"name": "Task Templates Read",
					"value": "Task Templates Read",
					"action": "Task Templates Read",
					"description": "Retrieve an existing task template",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/task_templates/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Task Templates Partial Update",
					"value": "Task Templates Partial Update",
					"action": "Task Templates Partial Update",
					"description": "Update an existing task template",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/task_templates/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Task Templates Update",
					"value": "Task Templates Update",
					"action": "Task Templates Update",
					"description": "Update an existing task template",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/task_templates/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Tasks List",
					"value": "Tasks List",
					"action": "Tasks List",
					"description": "Retrieve or search tasks",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/tasks"
						}
					}
				},
				{
					"name": "Tasks Create",
					"value": "Tasks Create",
					"action": "Tasks Create",
					"description": "Create a task",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/tasks"
						}
					}
				},
				{
					"name": "Tasks Read",
					"value": "Tasks Read",
					"action": "Tasks Read",
					"description": "Retrieve an existing task",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/tasks/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Tasks Partial Update",
					"value": "Tasks Partial Update",
					"action": "Tasks Partial Update",
					"description": "Update an existing task",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/tasks/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Tasks Update",
					"value": "Tasks Update",
					"action": "Tasks Update",
					"description": "Update an existing task",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/tasks/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/inventory_categories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Categories List"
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
						"Practice Management"
					],
					"operation": [
						"Inventory Categories List"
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
						"Practice Management"
					],
					"operation": [
						"Inventory Categories List"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Categories List"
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
						"Practice Management"
					],
					"operation": [
						"Inventory Categories List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/inventory_categories/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Categories Read"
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
						"Practice Management"
					],
					"operation": [
						"Inventory Categories Read"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Categories Read"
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
						"Practice Management"
					],
					"operation": [
						"Inventory Categories Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/inventory_vaccines",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines List"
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
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines List"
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
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines List"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines List"
					]
				}
			}
		},
		{
			"displayName": "Cvx Code",
			"name": "cvx_code",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cvx_code",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines List"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines List"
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
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/inventory_vaccines",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines Create"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines Create"
					]
				}
			}
		},
		{
			"displayName": "Cvx Code",
			"name": "cvx_code",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cvx_code",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines Create"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines Create"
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
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/inventory_vaccines/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines Read"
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
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines Read"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines Read"
					]
				}
			}
		},
		{
			"displayName": "Cvx Code",
			"name": "cvx_code",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cvx_code",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines Read"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines Read"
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
						"Practice Management"
					],
					"operation": [
						"Inventory Vaccines Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/messages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages List"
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
						"Practice Management"
					],
					"operation": [
						"Messages List"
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
						"Practice Management"
					],
					"operation": [
						"Messages List"
					]
				}
			}
		},
		{
			"displayName": "Patient",
			"name": "patient",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "patient",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages List"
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
						"Practice Management"
					],
					"operation": [
						"Messages List"
					]
				}
			}
		},
		{
			"displayName": "Responsible User",
			"name": "responsible_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "responsible_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages List"
					]
				}
			}
		},
		{
			"displayName": "Updated Since",
			"name": "updated_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updated_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages List"
					]
				}
			}
		},
		{
			"displayName": "Received Since",
			"name": "received_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "received_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages List"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "owner",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "owner",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages List"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/messages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Create"
					]
				}
			}
		},
		{
			"displayName": "Patient",
			"name": "patient",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "patient",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Create"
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
						"Practice Management"
					],
					"operation": [
						"Messages Create"
					]
				}
			}
		},
		{
			"displayName": "Responsible User",
			"name": "responsible_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "responsible_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Create"
					]
				}
			}
		},
		{
			"displayName": "Updated Since",
			"name": "updated_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updated_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Create"
					]
				}
			}
		},
		{
			"displayName": "Received Since",
			"name": "received_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "received_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Create"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "owner",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "owner",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Create"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/messages/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Delete"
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
						"Practice Management"
					],
					"operation": [
						"Messages Delete"
					]
				}
			}
		},
		{
			"displayName": "Patient",
			"name": "patient",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "patient",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Delete"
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
						"Practice Management"
					],
					"operation": [
						"Messages Delete"
					]
				}
			}
		},
		{
			"displayName": "Responsible User",
			"name": "responsible_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "responsible_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Delete"
					]
				}
			}
		},
		{
			"displayName": "Updated Since",
			"name": "updated_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updated_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Delete"
					]
				}
			}
		},
		{
			"displayName": "Received Since",
			"name": "received_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "received_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Delete"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "owner",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "owner",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Delete"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/messages/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Read"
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
						"Practice Management"
					],
					"operation": [
						"Messages Read"
					]
				}
			}
		},
		{
			"displayName": "Patient",
			"name": "patient",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "patient",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Read"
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
						"Practice Management"
					],
					"operation": [
						"Messages Read"
					]
				}
			}
		},
		{
			"displayName": "Responsible User",
			"name": "responsible_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "responsible_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Read"
					]
				}
			}
		},
		{
			"displayName": "Updated Since",
			"name": "updated_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updated_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Read"
					]
				}
			}
		},
		{
			"displayName": "Received Since",
			"name": "received_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "received_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Read"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "owner",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "owner",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Read"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/messages/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Partial Update"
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
						"Practice Management"
					],
					"operation": [
						"Messages Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Patient",
			"name": "patient",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "patient",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Partial Update"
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
						"Practice Management"
					],
					"operation": [
						"Messages Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Responsible User",
			"name": "responsible_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "responsible_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Updated Since",
			"name": "updated_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updated_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Received Since",
			"name": "received_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "received_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "owner",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "owner",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/messages/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Update"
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
						"Practice Management"
					],
					"operation": [
						"Messages Update"
					]
				}
			}
		},
		{
			"displayName": "Patient",
			"name": "patient",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "patient",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Update"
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
						"Practice Management"
					],
					"operation": [
						"Messages Update"
					]
				}
			}
		},
		{
			"displayName": "Responsible User",
			"name": "responsible_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "responsible_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Update"
					]
				}
			}
		},
		{
			"displayName": "Updated Since",
			"name": "updated_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "updated_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Update"
					]
				}
			}
		},
		{
			"displayName": "Received Since",
			"name": "received_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "received_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Update"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "owner",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "owner",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Update"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Messages Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/offices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Offices List"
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
						"Practice Management"
					],
					"operation": [
						"Offices List"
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
						"Practice Management"
					],
					"operation": [
						"Offices List"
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
						"Practice Management"
					],
					"operation": [
						"Offices List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/offices/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Offices Read"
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
						"Practice Management"
					],
					"operation": [
						"Offices Read"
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
						"Practice Management"
					],
					"operation": [
						"Offices Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/offices/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Offices Partial Update"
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
						"Practice Management"
					],
					"operation": [
						"Offices Partial Update"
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
						"Practice Management"
					],
					"operation": [
						"Offices Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/offices/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Offices Update"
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
						"Practice Management"
					],
					"operation": [
						"Offices Update"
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
						"Practice Management"
					],
					"operation": [
						"Offices Update"
					]
				}
			}
		},
		{
			"displayName": "POST /api/offices/{id}/add_exam_room",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Offices Add Exam Room"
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
						"Practice Management"
					],
					"operation": [
						"Offices Add Exam Room"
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
						"Practice Management"
					],
					"operation": [
						"Offices Add Exam Room"
					]
				}
			}
		},
		{
			"displayName": "GET /api/task_categories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Categories List"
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
						"Practice Management"
					],
					"operation": [
						"Task Categories List"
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
						"Practice Management"
					],
					"operation": [
						"Task Categories List"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Categories List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/task_categories",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Categories Create"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Categories Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/task_categories/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Categories Read"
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
						"Practice Management"
					],
					"operation": [
						"Task Categories Read"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Categories Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/task_categories/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Categories Partial Update"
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
						"Practice Management"
					],
					"operation": [
						"Task Categories Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Categories Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/task_categories/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Categories Update"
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
						"Practice Management"
					],
					"operation": [
						"Task Categories Update"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Categories Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/task_notes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Notes List"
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
						"Practice Management"
					],
					"operation": [
						"Task Notes List"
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
						"Practice Management"
					],
					"operation": [
						"Task Notes List"
					]
				}
			}
		},
		{
			"displayName": "Task",
			"name": "task",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "task",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Notes List"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Notes List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/task_notes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Notes Create"
					]
				}
			}
		},
		{
			"displayName": "Task",
			"name": "task",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "task",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Notes Create"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Notes Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/task_notes/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Notes Read"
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
						"Practice Management"
					],
					"operation": [
						"Task Notes Read"
					]
				}
			}
		},
		{
			"displayName": "Task",
			"name": "task",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "task",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Notes Read"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Notes Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/task_notes/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Notes Partial Update"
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
						"Practice Management"
					],
					"operation": [
						"Task Notes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Task",
			"name": "task",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "task",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Notes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Notes Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/task_notes/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Notes Update"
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
						"Practice Management"
					],
					"operation": [
						"Task Notes Update"
					]
				}
			}
		},
		{
			"displayName": "Task",
			"name": "task",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "task",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Notes Update"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Notes Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/task_statuses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Statuses List"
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
						"Practice Management"
					],
					"operation": [
						"Task Statuses List"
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
						"Practice Management"
					],
					"operation": [
						"Task Statuses List"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Statuses List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/task_statuses",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Statuses Create"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Statuses Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/task_statuses/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Statuses Read"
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
						"Practice Management"
					],
					"operation": [
						"Task Statuses Read"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Statuses Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/task_statuses/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Statuses Partial Update"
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
						"Practice Management"
					],
					"operation": [
						"Task Statuses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Statuses Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/task_statuses/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Statuses Update"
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
						"Practice Management"
					],
					"operation": [
						"Task Statuses Update"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Statuses Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/task_templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates List"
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
						"Practice Management"
					],
					"operation": [
						"Task Templates List"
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
						"Practice Management"
					],
					"operation": [
						"Task Templates List"
					]
				}
			}
		},
		{
			"displayName": "Assignee User",
			"name": "assignee_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates List"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates List"
					]
				}
			}
		},
		{
			"displayName": "Assignee Group",
			"name": "assignee_group",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates List"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates List"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/task_templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Create"
					]
				}
			}
		},
		{
			"displayName": "Assignee User",
			"name": "assignee_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Create"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Create"
					]
				}
			}
		},
		{
			"displayName": "Assignee Group",
			"name": "assignee_group",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Create"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Create"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/task_templates/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Read"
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
						"Practice Management"
					],
					"operation": [
						"Task Templates Read"
					]
				}
			}
		},
		{
			"displayName": "Assignee User",
			"name": "assignee_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Read"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Read"
					]
				}
			}
		},
		{
			"displayName": "Assignee Group",
			"name": "assignee_group",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Read"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Read"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/task_templates/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Partial Update"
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
						"Practice Management"
					],
					"operation": [
						"Task Templates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Assignee User",
			"name": "assignee_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Assignee Group",
			"name": "assignee_group",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/task_templates/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Update"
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
						"Practice Management"
					],
					"operation": [
						"Task Templates Update"
					]
				}
			}
		},
		{
			"displayName": "Assignee User",
			"name": "assignee_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Update"
					]
				}
			}
		},
		{
			"displayName": "Assignee Group",
			"name": "assignee_group",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Update"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Update"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Task Templates Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/tasks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks List"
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
						"Practice Management"
					],
					"operation": [
						"Tasks List"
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
						"Practice Management"
					],
					"operation": [
						"Tasks List"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks List"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks List"
					]
				}
			}
		},
		{
			"displayName": "Due At Date",
			"name": "due_at_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks List"
					]
				}
			}
		},
		{
			"displayName": "Due At Unknown",
			"name": "due_at_unknown",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_unknown",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks List"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks List"
					]
				}
			}
		},
		{
			"displayName": "Due At Since",
			"name": "due_at_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks List"
					]
				}
			}
		},
		{
			"displayName": "Assignee User",
			"name": "assignee_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks List"
					]
				}
			}
		},
		{
			"displayName": "Assignee Group",
			"name": "assignee_group",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks List"
					]
				}
			}
		},
		{
			"displayName": "Due At Range",
			"name": "due_at_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/tasks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Create"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Create"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Create"
					]
				}
			}
		},
		{
			"displayName": "Due At Date",
			"name": "due_at_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Create"
					]
				}
			}
		},
		{
			"displayName": "Due At Unknown",
			"name": "due_at_unknown",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_unknown",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Create"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Create"
					]
				}
			}
		},
		{
			"displayName": "Due At Since",
			"name": "due_at_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Create"
					]
				}
			}
		},
		{
			"displayName": "Assignee User",
			"name": "assignee_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Create"
					]
				}
			}
		},
		{
			"displayName": "Assignee Group",
			"name": "assignee_group",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Create"
					]
				}
			}
		},
		{
			"displayName": "Due At Range",
			"name": "due_at_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/tasks/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Read"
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
						"Practice Management"
					],
					"operation": [
						"Tasks Read"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Read"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Read"
					]
				}
			}
		},
		{
			"displayName": "Due At Date",
			"name": "due_at_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Read"
					]
				}
			}
		},
		{
			"displayName": "Due At Unknown",
			"name": "due_at_unknown",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_unknown",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Read"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Read"
					]
				}
			}
		},
		{
			"displayName": "Due At Since",
			"name": "due_at_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Read"
					]
				}
			}
		},
		{
			"displayName": "Assignee User",
			"name": "assignee_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Read"
					]
				}
			}
		},
		{
			"displayName": "Assignee Group",
			"name": "assignee_group",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Read"
					]
				}
			}
		},
		{
			"displayName": "Due At Range",
			"name": "due_at_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/tasks/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Partial Update"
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
						"Practice Management"
					],
					"operation": [
						"Tasks Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Due At Date",
			"name": "due_at_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Due At Unknown",
			"name": "due_at_unknown",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_unknown",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Due At Since",
			"name": "due_at_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Assignee User",
			"name": "assignee_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Assignee Group",
			"name": "assignee_group",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Due At Range",
			"name": "due_at_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/tasks/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Update"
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
						"Practice Management"
					],
					"operation": [
						"Tasks Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "status",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Update"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "category",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Update"
					]
				}
			}
		},
		{
			"displayName": "Due At Date",
			"name": "due_at_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Update"
					]
				}
			}
		},
		{
			"displayName": "Due At Unknown",
			"name": "due_at_unknown",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_unknown",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Update"
					]
				}
			}
		},
		{
			"displayName": "Since",
			"name": "since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Update"
					]
				}
			}
		},
		{
			"displayName": "Due At Since",
			"name": "due_at_since",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_since",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Update"
					]
				}
			}
		},
		{
			"displayName": "Assignee User",
			"name": "assignee_user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Update"
					]
				}
			}
		},
		{
			"displayName": "Assignee Group",
			"name": "assignee_group",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "assignee_group",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Update"
					]
				}
			}
		},
		{
			"displayName": "Due At Range",
			"name": "due_at_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "due_at_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Practice Management"
					],
					"operation": [
						"Tasks Update"
					]
				}
			}
		},
];
