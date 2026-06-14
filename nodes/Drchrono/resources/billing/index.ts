import type { INodeProperties } from 'n8n-workflow';

export const billingDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					]
				}
			},
			"options": [
				{
					"name": "Billing Profiles List",
					"value": "Billing Profiles List",
					"action": "Billing Profiles List",
					"description": "Retrieve or search billing profiles",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/billing_profiles"
						}
					}
				},
				{
					"name": "Billing Profiles Read",
					"value": "Billing Profiles Read",
					"action": "Billing Profiles Read",
					"description": "Retrieve an existing billing profiles",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/billing_profiles/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Comm Logs List",
					"value": "Comm Logs List",
					"action": "Comm Logs List",
					"description": "Retrieve or search communicatioin (phone call) logs",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/comm_logs"
						}
					}
				},
				{
					"name": "Comm Logs Create",
					"value": "Comm Logs Create",
					"action": "Comm Logs Create",
					"description": "Create communication (phone call) logs",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/comm_logs"
						}
					}
				},
				{
					"name": "Comm Logs Read",
					"value": "Comm Logs Read",
					"action": "Comm Logs Read",
					"description": "Retrieve an existing communication (phone call) logs",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/comm_logs/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Comm Logs Partial Update",
					"value": "Comm Logs Partial Update",
					"action": "Comm Logs Partial Update",
					"description": "Update an existing communication (phone call) logs",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/comm_logs/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Comm Logs Update",
					"value": "Comm Logs Update",
					"action": "Comm Logs Update",
					"description": "Update an existing communication (phone call) logs",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/comm_logs/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Custom Insurance Plan Names List",
					"value": "Custom Insurance Plan Names List",
					"action": "Custom Insurance Plan Names List",
					"description": "Retrieve or search custom insurance plan names",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/custom_insurance_plan_names"
						}
					}
				},
				{
					"name": "Custom Insurance Plan Names Read",
					"value": "Custom Insurance Plan Names Read",
					"action": "Custom Insurance Plan Names Read",
					"description": "Retrieve an existing custom insurance plan name",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/custom_insurance_plan_names/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Eligibility Checks List",
					"value": "Eligibility Checks List",
					"action": "Eligibility Checks List",
					"description": "Retrieve or search past eligibility checks for patient",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/eligibility_checks"
						}
					}
				},
				{
					"name": "Eligibility Checks Read",
					"value": "Eligibility Checks Read",
					"action": "Eligibility Checks Read",
					"description": "Retrieve an existing past eligibility check",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/eligibility_checks/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Line Items List",
					"value": "Line Items List",
					"action": "Line Items List",
					"description": "Retrieve or search billing line items",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/line_items"
						}
					}
				},
				{
					"name": "Line Items Create",
					"value": "Line Items Create",
					"action": "Line Items Create",
					"description": "Create billing line item for appointments",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/line_items"
						}
					}
				},
				{
					"name": "Line Items Delete",
					"value": "Line Items Delete",
					"action": "Line Items Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/line_items/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Line Items Read",
					"value": "Line Items Read",
					"action": "Line Items Read",
					"description": "Retrieve an existing billing line item",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/line_items/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Line Items Partial Update",
					"value": "Line Items Partial Update",
					"action": "Line Items Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/line_items/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Line Items Update",
					"value": "Line Items Update",
					"action": "Line Items Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/line_items/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Payment Log List",
					"value": "Patient Payment Log List",
					"action": "Patient Payment Log List",
					"description": "Retrieve or search patient payment logs",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_payment_log"
						}
					}
				},
				{
					"name": "Patient Payment Log Read",
					"value": "Patient Payment Log Read",
					"action": "Patient Payment Log Read",
					"description": "Retrieve an existing patient payment log",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_payment_log/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Payments List",
					"value": "Patient Payments List",
					"action": "Patient Payments List",
					"description": "Retrieve or search patient payments",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_payments"
						}
					}
				},
				{
					"name": "Patient Payments Create",
					"value": "Patient Payments Create",
					"action": "Patient Payments Create",
					"description": "Create patient payment",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/patient_payments"
						}
					}
				},
				{
					"name": "Patient Payments Read",
					"value": "Patient Payments Read",
					"action": "Patient Payments Read",
					"description": "Retrieve an existing patient payment",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_payments/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Procedures List",
					"value": "Procedures List",
					"action": "Procedures List",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/procedures"
						}
					}
				},
				{
					"name": "Procedures Read",
					"value": "Procedures Read",
					"action": "Procedures Read",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/procedures/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Transactions List",
					"value": "Transactions List",
					"action": "Transactions List",
					"description": "Retrieve or search insurance transactions associated with billing line items",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/transactions"
						}
					}
				},
				{
					"name": "Transactions Read",
					"value": "Transactions Read",
					"action": "Transactions Read",
					"description": "Retrieve an existing insurance transaction",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/transactions/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/billing_profiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Billing Profiles List"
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
						"Billing"
					],
					"operation": [
						"Billing Profiles List"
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
						"Billing"
					],
					"operation": [
						"Billing Profiles List"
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
						"Billing"
					],
					"operation": [
						"Billing Profiles List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/billing_profiles/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Billing Profiles Read"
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
						"Billing"
					],
					"operation": [
						"Billing Profiles Read"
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
						"Billing"
					],
					"operation": [
						"Billing Profiles Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/comm_logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Comm Logs List"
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
						"Billing"
					],
					"operation": [
						"Comm Logs List"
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
						"Billing"
					],
					"operation": [
						"Comm Logs List"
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
						"Billing"
					],
					"operation": [
						"Comm Logs List"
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
						"Billing"
					],
					"operation": [
						"Comm Logs List"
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
						"Billing"
					],
					"operation": [
						"Comm Logs List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/comm_logs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Comm Logs Create"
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
						"Billing"
					],
					"operation": [
						"Comm Logs Create"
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
						"Billing"
					],
					"operation": [
						"Comm Logs Create"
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
						"Billing"
					],
					"operation": [
						"Comm Logs Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/comm_logs/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Comm Logs Read"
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
						"Billing"
					],
					"operation": [
						"Comm Logs Read"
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
						"Billing"
					],
					"operation": [
						"Comm Logs Read"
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
						"Billing"
					],
					"operation": [
						"Comm Logs Read"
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
						"Billing"
					],
					"operation": [
						"Comm Logs Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/comm_logs/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Comm Logs Partial Update"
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
						"Billing"
					],
					"operation": [
						"Comm Logs Partial Update"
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
						"Billing"
					],
					"operation": [
						"Comm Logs Partial Update"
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
						"Billing"
					],
					"operation": [
						"Comm Logs Partial Update"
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
						"Billing"
					],
					"operation": [
						"Comm Logs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/comm_logs/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Comm Logs Update"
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
						"Billing"
					],
					"operation": [
						"Comm Logs Update"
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
						"Billing"
					],
					"operation": [
						"Comm Logs Update"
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
						"Billing"
					],
					"operation": [
						"Comm Logs Update"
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
						"Billing"
					],
					"operation": [
						"Comm Logs Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/custom_insurance_plan_names",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Custom Insurance Plan Names List"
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
						"Billing"
					],
					"operation": [
						"Custom Insurance Plan Names List"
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
						"Billing"
					],
					"operation": [
						"Custom Insurance Plan Names List"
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
						"Billing"
					],
					"operation": [
						"Custom Insurance Plan Names List"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Custom Insurance Plan Names List"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Custom Insurance Plan Names List"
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
						"Billing"
					],
					"operation": [
						"Custom Insurance Plan Names List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/custom_insurance_plan_names/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Custom Insurance Plan Names Read"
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
						"Billing"
					],
					"operation": [
						"Custom Insurance Plan Names Read"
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
						"Billing"
					],
					"operation": [
						"Custom Insurance Plan Names Read"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "user",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Custom Insurance Plan Names Read"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Custom Insurance Plan Names Read"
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
						"Billing"
					],
					"operation": [
						"Custom Insurance Plan Names Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/eligibility_checks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Eligibility Checks List"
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
						"Billing"
					],
					"operation": [
						"Eligibility Checks List"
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
						"Billing"
					],
					"operation": [
						"Eligibility Checks List"
					]
				}
			}
		},
		{
			"displayName": "Appointment",
			"name": "appointment",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Eligibility Checks List"
					]
				}
			}
		},
		{
			"displayName": "Appointment Date",
			"name": "appointment_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Eligibility Checks List"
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
						"Billing"
					],
					"operation": [
						"Eligibility Checks List"
					]
				}
			}
		},
		{
			"displayName": "Query Date Range",
			"name": "query_date_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query_date_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Eligibility Checks List"
					]
				}
			}
		},
		{
			"displayName": "Appointment Date Range",
			"name": "appointment_date_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment_date_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Eligibility Checks List"
					]
				}
			}
		},
		{
			"displayName": "Query Date",
			"name": "query_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Eligibility Checks List"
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
						"Billing"
					],
					"operation": [
						"Eligibility Checks List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/eligibility_checks/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Eligibility Checks Read"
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
						"Billing"
					],
					"operation": [
						"Eligibility Checks Read"
					]
				}
			}
		},
		{
			"displayName": "Appointment",
			"name": "appointment",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Eligibility Checks Read"
					]
				}
			}
		},
		{
			"displayName": "Appointment Date",
			"name": "appointment_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Eligibility Checks Read"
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
						"Billing"
					],
					"operation": [
						"Eligibility Checks Read"
					]
				}
			}
		},
		{
			"displayName": "Query Date Range",
			"name": "query_date_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query_date_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Eligibility Checks Read"
					]
				}
			}
		},
		{
			"displayName": "Appointment Date Range",
			"name": "appointment_date_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment_date_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Eligibility Checks Read"
					]
				}
			}
		},
		{
			"displayName": "Query Date",
			"name": "query_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Eligibility Checks Read"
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
						"Billing"
					],
					"operation": [
						"Eligibility Checks Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/line_items",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items List"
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
						"Billing"
					],
					"operation": [
						"Line Items List"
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
						"Billing"
					],
					"operation": [
						"Line Items List"
					]
				}
			}
		},
		{
			"displayName": "Posted Date",
			"name": "posted_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "posted_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items List"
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
						"Billing"
					],
					"operation": [
						"Line Items List"
					]
				}
			}
		},
		{
			"displayName": "Office",
			"name": "office",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "office",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items List"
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
						"Billing"
					],
					"operation": [
						"Line Items List"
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
						"Billing"
					],
					"operation": [
						"Line Items List"
					]
				}
			}
		},
		{
			"displayName": "Appointment",
			"name": "appointment",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items List"
					]
				}
			}
		},
		{
			"displayName": "Service Date",
			"name": "service_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "service_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/line_items",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Create"
					]
				}
			}
		},
		{
			"displayName": "Posted Date",
			"name": "posted_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "posted_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Create"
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
						"Billing"
					],
					"operation": [
						"Line Items Create"
					]
				}
			}
		},
		{
			"displayName": "Office",
			"name": "office",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "office",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Create"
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
						"Billing"
					],
					"operation": [
						"Line Items Create"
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
						"Billing"
					],
					"operation": [
						"Line Items Create"
					]
				}
			}
		},
		{
			"displayName": "Appointment",
			"name": "appointment",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Create"
					]
				}
			}
		},
		{
			"displayName": "Service Date",
			"name": "service_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "service_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/line_items/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Delete"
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
						"Billing"
					],
					"operation": [
						"Line Items Delete"
					]
				}
			}
		},
		{
			"displayName": "Posted Date",
			"name": "posted_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "posted_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Delete"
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
						"Billing"
					],
					"operation": [
						"Line Items Delete"
					]
				}
			}
		},
		{
			"displayName": "Office",
			"name": "office",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "office",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Delete"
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
						"Billing"
					],
					"operation": [
						"Line Items Delete"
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
						"Billing"
					],
					"operation": [
						"Line Items Delete"
					]
				}
			}
		},
		{
			"displayName": "Appointment",
			"name": "appointment",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Delete"
					]
				}
			}
		},
		{
			"displayName": "Service Date",
			"name": "service_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "service_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/line_items/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Read"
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
						"Billing"
					],
					"operation": [
						"Line Items Read"
					]
				}
			}
		},
		{
			"displayName": "Posted Date",
			"name": "posted_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "posted_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Read"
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
						"Billing"
					],
					"operation": [
						"Line Items Read"
					]
				}
			}
		},
		{
			"displayName": "Office",
			"name": "office",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "office",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Read"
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
						"Billing"
					],
					"operation": [
						"Line Items Read"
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
						"Billing"
					],
					"operation": [
						"Line Items Read"
					]
				}
			}
		},
		{
			"displayName": "Appointment",
			"name": "appointment",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Read"
					]
				}
			}
		},
		{
			"displayName": "Service Date",
			"name": "service_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "service_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/line_items/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Partial Update"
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
						"Billing"
					],
					"operation": [
						"Line Items Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Posted Date",
			"name": "posted_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "posted_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Partial Update"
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
						"Billing"
					],
					"operation": [
						"Line Items Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Office",
			"name": "office",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "office",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Partial Update"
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
						"Billing"
					],
					"operation": [
						"Line Items Partial Update"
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
						"Billing"
					],
					"operation": [
						"Line Items Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Appointment",
			"name": "appointment",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Service Date",
			"name": "service_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "service_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/line_items/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Update"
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
						"Billing"
					],
					"operation": [
						"Line Items Update"
					]
				}
			}
		},
		{
			"displayName": "Posted Date",
			"name": "posted_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "posted_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Update"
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
						"Billing"
					],
					"operation": [
						"Line Items Update"
					]
				}
			}
		},
		{
			"displayName": "Office",
			"name": "office",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "office",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Update"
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
						"Billing"
					],
					"operation": [
						"Line Items Update"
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
						"Billing"
					],
					"operation": [
						"Line Items Update"
					]
				}
			}
		},
		{
			"displayName": "Appointment",
			"name": "appointment",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Update"
					]
				}
			}
		},
		{
			"displayName": "Service Date",
			"name": "service_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "service_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Line Items Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_payment_log",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Patient Payment Log List"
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
						"Billing"
					],
					"operation": [
						"Patient Payment Log List"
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
						"Billing"
					],
					"operation": [
						"Patient Payment Log List"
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
						"Billing"
					],
					"operation": [
						"Patient Payment Log List"
					]
				}
			}
		},
		{
			"displayName": "Office",
			"name": "office",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "office",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Patient Payment Log List"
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
						"Billing"
					],
					"operation": [
						"Patient Payment Log List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_payment_log/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Patient Payment Log Read"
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
						"Billing"
					],
					"operation": [
						"Patient Payment Log Read"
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
						"Billing"
					],
					"operation": [
						"Patient Payment Log Read"
					]
				}
			}
		},
		{
			"displayName": "Office",
			"name": "office",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "office",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Patient Payment Log Read"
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
						"Billing"
					],
					"operation": [
						"Patient Payment Log Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_payments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Patient Payments List"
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
						"Billing"
					],
					"operation": [
						"Patient Payments List"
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
						"Billing"
					],
					"operation": [
						"Patient Payments List"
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
						"Billing"
					],
					"operation": [
						"Patient Payments List"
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
						"Billing"
					],
					"operation": [
						"Patient Payments List"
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
						"Billing"
					],
					"operation": [
						"Patient Payments List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/patient_payments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Patient Payments Create"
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
						"Billing"
					],
					"operation": [
						"Patient Payments Create"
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
						"Billing"
					],
					"operation": [
						"Patient Payments Create"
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
						"Billing"
					],
					"operation": [
						"Patient Payments Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_payments/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Patient Payments Read"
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
						"Billing"
					],
					"operation": [
						"Patient Payments Read"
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
						"Billing"
					],
					"operation": [
						"Patient Payments Read"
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
						"Billing"
					],
					"operation": [
						"Patient Payments Read"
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
						"Billing"
					],
					"operation": [
						"Patient Payments Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/procedures",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Procedures List"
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
						"Billing"
					],
					"operation": [
						"Procedures List"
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
						"Billing"
					],
					"operation": [
						"Procedures List"
					]
				}
			}
		},
		{
			"displayName": "Mu Date",
			"name": "mu_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mu_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Procedures List"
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
						"Billing"
					],
					"operation": [
						"Procedures List"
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
						"Billing"
					],
					"operation": [
						"Procedures List"
					]
				}
			}
		},
		{
			"displayName": "Mu Date Range",
			"name": "mu_date_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mu_date_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Procedures List"
					]
				}
			}
		},
		{
			"displayName": "Appointment",
			"name": "appointment",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Procedures List"
					]
				}
			}
		},
		{
			"displayName": "Service Date",
			"name": "service_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "service_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Procedures List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/procedures/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Procedures Read"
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
						"Billing"
					],
					"operation": [
						"Procedures Read"
					]
				}
			}
		},
		{
			"displayName": "Mu Date",
			"name": "mu_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mu_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Procedures Read"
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
						"Billing"
					],
					"operation": [
						"Procedures Read"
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
						"Billing"
					],
					"operation": [
						"Procedures Read"
					]
				}
			}
		},
		{
			"displayName": "Mu Date Range",
			"name": "mu_date_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "mu_date_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Procedures Read"
					]
				}
			}
		},
		{
			"displayName": "Appointment",
			"name": "appointment",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Procedures Read"
					]
				}
			}
		},
		{
			"displayName": "Service Date",
			"name": "service_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "service_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Procedures Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/transactions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Transactions List"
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
						"Billing"
					],
					"operation": [
						"Transactions List"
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
						"Billing"
					],
					"operation": [
						"Transactions List"
					]
				}
			}
		},
		{
			"displayName": "Line Item",
			"name": "line_item",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "line_item",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Transactions List"
					]
				}
			}
		},
		{
			"displayName": "Posted Date",
			"name": "posted_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "posted_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Transactions List"
					]
				}
			}
		},
		{
			"displayName": "Appointment",
			"name": "appointment",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Transactions List"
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
						"Billing"
					],
					"operation": [
						"Transactions List"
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
						"Billing"
					],
					"operation": [
						"Transactions List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/transactions/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Transactions Read"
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
						"Billing"
					],
					"operation": [
						"Transactions Read"
					]
				}
			}
		},
		{
			"displayName": "Line Item",
			"name": "line_item",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "line_item",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Transactions Read"
					]
				}
			}
		},
		{
			"displayName": "Posted Date",
			"name": "posted_date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "posted_date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Transactions Read"
					]
				}
			}
		},
		{
			"displayName": "Appointment",
			"name": "appointment",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "appointment",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Billing"
					],
					"operation": [
						"Transactions Read"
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
						"Billing"
					],
					"operation": [
						"Transactions Read"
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
						"Billing"
					],
					"operation": [
						"Transactions Read"
					]
				}
			}
		},
];
