import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { administrativeDescription } from './resources/administrative';
import { clinicalDescription } from './resources/clinical';
import { billingDescription } from './resources/billing';
import { practiceManagementDescription } from './resources/practice-management';

export class Drchrono implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Drchrono',
                name: 'N8nDevDrchrono',
                icon: { light: 'file:./drchrono.png', dark: 'file:./drchrono.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Detailed reference for precise behavior.',
                defaults: { name: 'Drchrono' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevDrchronoApi',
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
					"name": "Administrative",
					"value": "Administrative",
					"description": "Create and manage administrative resources"
				},
				{
					"name": "Clinical",
					"value": "Clinical",
					"description": "Create and manage clinical resources"
				},
				{
					"name": "Billing",
					"value": "Billing",
					"description": "Create and manage billing resources"
				},
				{
					"name": "Practice Management",
					"value": "Practice Management",
					"description": "Create and manage practice management resources"
				}
			],
			"default": ""
		},
		...administrativeDescription,
		...clinicalDescription,
		...billingDescription,
		...practiceManagementDescription
                ],
        };
}
