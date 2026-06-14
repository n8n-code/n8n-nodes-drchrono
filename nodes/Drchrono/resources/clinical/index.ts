import type { INodeProperties } from 'n8n-workflow';

export const clinicalDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					]
				}
			},
			"options": [
				{
					"name": "Allergies List",
					"value": "Allergies List",
					"action": "Allergies List",
					"description": "Retrieve or search patient allergies",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/allergies"
						}
					}
				},
				{
					"name": "Allergies Create",
					"value": "Allergies Create",
					"action": "Allergies Create",
					"description": "Create patient allergy",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/allergies"
						}
					}
				},
				{
					"name": "Allergies Read",
					"value": "Allergies Read",
					"action": "Allergies Read",
					"description": "Retrieve an existing patient allergy",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/allergies/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Allergies Partial Update",
					"value": "Allergies Partial Update",
					"action": "Allergies Partial Update",
					"description": "Update an existing patient allergy",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/allergies/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Allergies Update",
					"value": "Allergies Update",
					"action": "Allergies Update",
					"description": "Update an existing patient allergy",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/allergies/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Amendments List",
					"value": "Amendments List",
					"action": "Amendments List",
					"description": "Retrieve or search patient amendments. You can only interact with amendments created by your API application",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/amendments"
						}
					}
				},
				{
					"name": "Amendments Create",
					"value": "Amendments Create",
					"action": "Amendments Create",
					"description": "Create patient amendments to a patient's clinical records",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/amendments"
						}
					}
				},
				{
					"name": "Amendments Delete",
					"value": "Amendments Delete",
					"action": "Amendments Delete",
					"description": "Delete an existing patient amendment, you can only interact with amendments created by your API application",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/amendments/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Amendments Read",
					"value": "Amendments Read",
					"action": "Amendments Read",
					"description": "Retrieve an existing patient amendment, you can only interact with amendments created by your API application",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/amendments/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Amendments Partial Update",
					"value": "Amendments Partial Update",
					"action": "Amendments Partial Update",
					"description": "Update an existing patient amendment, you can only interact with amendments created by your API application",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/amendments/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Amendments Update",
					"value": "Amendments Update",
					"action": "Amendments Update",
					"description": "Update an existing patient amendment, you can only interact with amendments created by your API application",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/amendments/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Appointment Profiles List",
					"value": "Appointment Profiles List",
					"action": "Appointment Profiles List",
					"description": "Retrieve or search appointment profiles for a doctor's calendar",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/appointment_profiles"
						}
					}
				},
				{
					"name": "Appointment Profiles Create",
					"value": "Appointment Profiles Create",
					"action": "Appointment Profiles Create",
					"description": "Create appointment profiles for a doctor's calendar",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/appointment_profiles"
						}
					}
				},
				{
					"name": "Appointment Profiles Delete",
					"value": "Appointment Profiles Delete",
					"action": "Appointment Profiles Delete",
					"description": "Delete an existing appointment profile",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/appointment_profiles/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Appointment Profiles Read",
					"value": "Appointment Profiles Read",
					"action": "Appointment Profiles Read",
					"description": "Retrieve an existing appointment profile",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/appointment_profiles/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Appointment Profiles Partial Update",
					"value": "Appointment Profiles Partial Update",
					"action": "Appointment Profiles Partial Update",
					"description": "Update an existing appointment profile",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/appointment_profiles/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Appointment Profiles Update",
					"value": "Appointment Profiles Update",
					"action": "Appointment Profiles Update",
					"description": "Update an existing appointment profile",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/appointment_profiles/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Appointment Templates List",
					"value": "Appointment Templates List",
					"action": "Appointment Templates List",
					"description": "Retrieve or search appointment templates for a doctor's calendar",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/appointment_templates"
						}
					}
				},
				{
					"name": "Appointment Templates Create",
					"value": "Appointment Templates Create",
					"action": "Appointment Templates Create",
					"description": "Create appointment templates for a doctor's calendar",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/appointment_templates"
						}
					}
				},
				{
					"name": "Appointment Templates Delete",
					"value": "Appointment Templates Delete",
					"action": "Appointment Templates Delete",
					"description": "Delete an existing appointment template",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/appointment_templates/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Appointment Templates Read",
					"value": "Appointment Templates Read",
					"action": "Appointment Templates Read",
					"description": "Retrieve an existing appointment template",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/appointment_templates/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Appointment Templates Partial Update",
					"value": "Appointment Templates Partial Update",
					"action": "Appointment Templates Partial Update",
					"description": "Update an existing appointment template",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/appointment_templates/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Appointment Templates Update",
					"value": "Appointment Templates Update",
					"action": "Appointment Templates Update",
					"description": "Update an existing appointment template",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/appointment_templates/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Appointments List",
					"value": "Appointments List",
					"action": "Appointments List",
					"description": "Retrieve or search appointment or breaks.\n<b>Note:</b> Either `since`, `date` or `date_range` parameter must be specified.\n            ",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/appointments"
						}
					}
				},
				{
					"name": "Appointments Create",
					"value": "Appointments Create",
					"action": "Appointments Create",
					"description": "Create a new appointment or break on doctor's calendar",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/appointments"
						}
					}
				},
				{
					"name": "Appointments Delete",
					"value": "Appointments Delete",
					"action": "Appointments Delete",
					"description": "Delete an existing appointment or break",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/appointments/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Appointments Read",
					"value": "Appointments Read",
					"action": "Appointments Read",
					"description": "Retrieve an existing appointment or break",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/appointments/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Appointments Partial Update",
					"value": "Appointments Partial Update",
					"action": "Appointments Partial Update",
					"description": "Update an existing appointment or break",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/appointments/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Appointments Update",
					"value": "Appointments Update",
					"action": "Appointments Update",
					"description": "Update an existing appointment or break",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/appointments/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Care Plans List",
					"value": "Care Plans List",
					"action": "Care Plans List",
					"description": "Retrieve or search care plans",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/care_plans"
						}
					}
				},
				{
					"name": "Care Plans Read",
					"value": "Care Plans Read",
					"action": "Care Plans Read",
					"description": "Retrieve an existing care plan",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/care_plans/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Care Team Members List",
					"value": "Care Team Members List",
					"action": "Care Team Members List",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/care_team_members"
						}
					}
				},
				{
					"name": "Care Team Members Read",
					"value": "Care Team Members Read",
					"action": "Care Team Members Read",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/care_team_members/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Claim Billing Notes List",
					"value": "Claim Billing Notes List",
					"action": "Claim Billing Notes List",
					"description": "Retrieve or search billing notes",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/claim_billing_notes"
						}
					}
				},
				{
					"name": "Claim Billing Notes Create",
					"value": "Claim Billing Notes Create",
					"action": "Claim Billing Notes Create",
					"description": "Create a new billing note",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/claim_billing_notes"
						}
					}
				},
				{
					"name": "Claim Billing Notes Read",
					"value": "Claim Billing Notes Read",
					"action": "Claim Billing Notes Read",
					"description": "Retrieve an existing billing note",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/claim_billing_notes/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Clinical Note Field Types List",
					"value": "Clinical Note Field Types List",
					"action": "Clinical Note Field Types List",
					"description": "Retrieve or search clinical note field types",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/clinical_note_field_types"
						}
					}
				},
				{
					"name": "Clinical Note Field Types Read",
					"value": "Clinical Note Field Types Read",
					"action": "Clinical Note Field Types Read",
					"description": "Retrieve an existing clinial note field type",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/clinical_note_field_types/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Clinical Note Field Values List",
					"value": "Clinical Note Field Values List",
					"action": "Clinical Note Field Values List",
					"description": "Retrieve or search clinical note field values",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/clinical_note_field_values"
						}
					}
				},
				{
					"name": "Clinical Note Field Values Create",
					"value": "Clinical Note Field Values Create",
					"action": "Clinical Note Field Values Create",
					"description": "Create clinical note field value",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/clinical_note_field_values"
						}
					}
				},
				{
					"name": "Clinical Note Field Values Read",
					"value": "Clinical Note Field Values Read",
					"action": "Clinical Note Field Values Read",
					"description": "Retrieve an existing clinical note field value",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/clinical_note_field_values/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Clinical Note Field Values Partial Update",
					"value": "Clinical Note Field Values Partial Update",
					"action": "Clinical Note Field Values Partial Update",
					"description": "Update an existing clinical note field value",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/clinical_note_field_values/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Clinical Note Field Values Update",
					"value": "Clinical Note Field Values Update",
					"action": "Clinical Note Field Values Update",
					"description": "Update an existing clinical note field value",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/clinical_note_field_values/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Clinical Note Templates List",
					"value": "Clinical Note Templates List",
					"action": "Clinical Note Templates List",
					"description": "Retrieve or search clinical note templates",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/clinical_note_templates"
						}
					}
				},
				{
					"name": "Clinical Note Templates Read",
					"value": "Clinical Note Templates Read",
					"action": "Clinical Note Templates Read",
					"description": "Retrieve an existing clinical note tempalte",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/clinical_note_templates/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Clinical Notes List",
					"value": "Clinical Notes List",
					"action": "Clinical Notes List",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/clinical_notes"
						}
					}
				},
				{
					"name": "Clinical Notes Read",
					"value": "Clinical Notes Read",
					"action": "Clinical Notes Read",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/clinical_notes/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Consent Forms List",
					"value": "Consent Forms List",
					"action": "Consent Forms List",
					"description": "Retrieve or search patient consent forms",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/consent_forms"
						}
					}
				},
				{
					"name": "Consent Forms Create",
					"value": "Consent Forms Create",
					"action": "Consent Forms Create",
					"description": "Create a patient consent form",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/consent_forms"
						}
					}
				},
				{
					"name": "Consent Forms Read",
					"value": "Consent Forms Read",
					"action": "Consent Forms Read",
					"description": "Retrieve an existing patient consent form",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/consent_forms/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Consent Forms Partial Update",
					"value": "Consent Forms Partial Update",
					"action": "Consent Forms Partial Update",
					"description": "Update an existing patient consent form",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/consent_forms/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Consent Forms Update",
					"value": "Consent Forms Update",
					"action": "Consent Forms Update",
					"description": "Update an existing patient consent form",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/consent_forms/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Consent Forms Apply To Appointment",
					"value": "Consent Forms Apply To Appointment",
					"action": "Consent Forms Apply To Appointment",
					"description": "Assign (apply) a consent form to appointment",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/consent_forms/{{$parameter[\"id\"]}}/apply_to_appointment"
						}
					}
				},
				{
					"name": "Consent Forms Unapply From Appointment",
					"value": "Consent Forms Unapply From Appointment",
					"action": "Consent Forms Unapply From Appointment",
					"description": "Unassign (unapply) a consent form from appointment",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/consent_forms/{{$parameter[\"id\"]}}/unapply_from_appointment"
						}
					}
				},
				{
					"name": "Custom Appointment Fields List",
					"value": "Custom Appointment Fields List",
					"action": "Custom Appointment Fields List",
					"description": "Retrieve or search custom appointment fields",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/custom_appointment_fields"
						}
					}
				},
				{
					"name": "Custom Appointment Fields Create",
					"value": "Custom Appointment Fields Create",
					"action": "Custom Appointment Fields Create",
					"description": "Create custom appointment fields",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/custom_appointment_fields"
						}
					}
				},
				{
					"name": "Custom Appointment Fields Read",
					"value": "Custom Appointment Fields Read",
					"action": "Custom Appointment Fields Read",
					"description": "Retrieve an existing custom appointment field",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/custom_appointment_fields/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Custom Appointment Fields Partial Update",
					"value": "Custom Appointment Fields Partial Update",
					"action": "Custom Appointment Fields Partial Update",
					"description": "Update an existing custom appointment field",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/custom_appointment_fields/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Custom Appointment Fields Update",
					"value": "Custom Appointment Fields Update",
					"action": "Custom Appointment Fields Update",
					"description": "Update an existing custom appointment field",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/custom_appointment_fields/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Custom Demographics List",
					"value": "Custom Demographics List",
					"action": "Custom Demographics List",
					"description": "Retrieve or search custom demographics fields",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/custom_demographics"
						}
					}
				},
				{
					"name": "Custom Demographics Create",
					"value": "Custom Demographics Create",
					"action": "Custom Demographics Create",
					"description": "Create custom demographics fields",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/custom_demographics"
						}
					}
				},
				{
					"name": "Custom Demographics Read",
					"value": "Custom Demographics Read",
					"action": "Custom Demographics Read",
					"description": "Retrieve an existing custom demographics field",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/custom_demographics/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Custom Demographics Partial Update",
					"value": "Custom Demographics Partial Update",
					"action": "Custom Demographics Partial Update",
					"description": "Update an existing custom demographics field",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/custom_demographics/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Custom Demographics Update",
					"value": "Custom Demographics Update",
					"action": "Custom Demographics Update",
					"description": "Update an existing custom demographics field",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/custom_demographics/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Custom Vitals List",
					"value": "Custom Vitals List",
					"action": "Custom Vitals List",
					"description": "Retrieve or search custom vital types",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/custom_vitals"
						}
					}
				},
				{
					"name": "Custom Vitals Read",
					"value": "Custom Vitals Read",
					"action": "Custom Vitals Read",
					"description": "Retrieve an existing custom vital type",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/custom_vitals/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Documents List",
					"value": "Documents List",
					"action": "Documents List",
					"description": "Retrieve or search documents",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/documents"
						}
					}
				},
				{
					"name": "Documents Create",
					"value": "Documents Create",
					"action": "Documents Create",
					"description": "Create documents",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/documents"
						}
					}
				},
				{
					"name": "Documents Delete",
					"value": "Documents Delete",
					"action": "Documents Delete",
					"description": "Delete an existing appointment template",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/documents/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Documents Read",
					"value": "Documents Read",
					"action": "Documents Read",
					"description": "Retrieve an existing appointment template",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/documents/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Documents Partial Update",
					"value": "Documents Partial Update",
					"action": "Documents Partial Update",
					"description": "Update an existing appointment template",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/documents/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Documents Update",
					"value": "Documents Update",
					"action": "Documents Update",
					"description": "Update an existing appointment template",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/documents/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Eobs List",
					"value": "Eobs List",
					"action": "Eobs List",
					"description": "Retrieve or search EOB objects",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/eobs"
						}
					}
				},
				{
					"name": "Eobs Create",
					"value": "Eobs Create",
					"action": "Eobs Create",
					"description": "Create EOB object",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/eobs"
						}
					}
				},
				{
					"name": "Eobs Read",
					"value": "Eobs Read",
					"action": "Eobs Read",
					"description": "Retrieve an existing EOB object",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/eobs/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Fee Schedules List",
					"value": "Fee Schedules List",
					"action": "Fee Schedules List",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/fee_schedules"
						}
					}
				},
				{
					"name": "Fee Schedules Read",
					"value": "Fee Schedules Read",
					"action": "Fee Schedules Read",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/fee_schedules/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Implantable Devices List",
					"value": "Implantable Devices List",
					"action": "Implantable Devices List",
					"description": "Retrieve or search implantable devices",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/implantable_devices"
						}
					}
				},
				{
					"name": "Implantable Devices Read",
					"value": "Implantable Devices Read",
					"action": "Implantable Devices Read",
					"description": "Retrieve an existing implantable device",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/implantable_devices/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Insurances List",
					"value": "Insurances List",
					"action": "Insurances List",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/insurances"
						}
					}
				},
				{
					"name": "Insurances Read",
					"value": "Insurances Read",
					"action": "Insurances Read",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/insurances/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Documents List",
					"value": "Lab Documents List",
					"action": "Lab Documents List",
					"description": "Retrieve or search lab order documents",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/lab_documents"
						}
					}
				},
				{
					"name": "Lab Documents Create",
					"value": "Lab Documents Create",
					"action": "Lab Documents Create",
					"description": "Create lab order documents. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/lab_documents"
						}
					}
				},
				{
					"name": "Lab Documents Delete",
					"value": "Lab Documents Delete",
					"action": "Lab Documents Delete",
					"description": "Delete an existing lab order document",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/lab_documents/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Documents Read",
					"value": "Lab Documents Read",
					"action": "Lab Documents Read",
					"description": "Retrieve an existing lab order document",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/lab_documents/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Documents Partial Update",
					"value": "Lab Documents Partial Update",
					"action": "Lab Documents Partial Update",
					"description": "Update an existing lab order document",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/lab_documents/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Documents Update",
					"value": "Lab Documents Update",
					"action": "Lab Documents Update",
					"description": "Update an existing lab order document",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/lab_documents/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Orders List",
					"value": "Lab Orders List",
					"action": "Lab Orders List",
					"description": "Retrieve or search lab orders",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/lab_orders"
						}
					}
				},
				{
					"name": "Lab Orders Create",
					"value": "Lab Orders Create",
					"action": "Lab Orders Create",
					"description": "Create lab orders. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/lab_orders"
						}
					}
				},
				{
					"name": "Lab Orders Delete",
					"value": "Lab Orders Delete",
					"action": "Lab Orders Delete",
					"description": "Delete an existing lab order",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/lab_orders/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Orders Read",
					"value": "Lab Orders Read",
					"action": "Lab Orders Read",
					"description": "Retrieve an existing lab order",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/lab_orders/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Orders Partial Update",
					"value": "Lab Orders Partial Update",
					"action": "Lab Orders Partial Update",
					"description": "Update an existing lab order",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/lab_orders/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Orders Update",
					"value": "Lab Orders Update",
					"action": "Lab Orders Update",
					"description": "Update an existing lab order",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/lab_orders/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Orders Summary List",
					"value": "Lab Orders Summary List",
					"action": "Lab Orders Summary List",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/lab_orders_summary"
						}
					}
				},
				{
					"name": "Lab Orders Summary Read",
					"value": "Lab Orders Summary Read",
					"action": "Lab Orders Summary Read",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/lab_orders_summary/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Results List",
					"value": "Lab Results List",
					"action": "Lab Results List",
					"description": "Retrieve or search lab results",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/lab_results"
						}
					}
				},
				{
					"name": "Lab Results Create",
					"value": "Lab Results Create",
					"action": "Lab Results Create",
					"description": "Create lab results. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/lab_results"
						}
					}
				},
				{
					"name": "Lab Results Delete",
					"value": "Lab Results Delete",
					"action": "Lab Results Delete",
					"description": "Delete an existing lab result",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/lab_results/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Results Read",
					"value": "Lab Results Read",
					"action": "Lab Results Read",
					"description": "Retrieve an existing lab result",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/lab_results/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Results Partial Update",
					"value": "Lab Results Partial Update",
					"action": "Lab Results Partial Update",
					"description": "Update an existing lab result",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/lab_results/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Results Update",
					"value": "Lab Results Update",
					"action": "Lab Results Update",
					"description": "Update an existing lab result",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/lab_results/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Tests List",
					"value": "Lab Tests List",
					"action": "Lab Tests List",
					"description": "Retrieve or search lab tests",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/lab_tests"
						}
					}
				},
				{
					"name": "Lab Tests Create",
					"value": "Lab Tests Create",
					"action": "Lab Tests Create",
					"description": "Create lab tests. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/lab_tests"
						}
					}
				},
				{
					"name": "Lab Tests Delete",
					"value": "Lab Tests Delete",
					"action": "Lab Tests Delete",
					"description": "Delete an existing lab test",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/lab_tests/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Tests Read",
					"value": "Lab Tests Read",
					"action": "Lab Tests Read",
					"description": "Retrieve an existing lab test",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/lab_tests/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Tests Partial Update",
					"value": "Lab Tests Partial Update",
					"action": "Lab Tests Partial Update",
					"description": "Update an existing lab test",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/lab_tests/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Lab Tests Update",
					"value": "Lab Tests Update",
					"action": "Lab Tests Update",
					"description": "Update an existing lab test",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/lab_tests/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Medications List",
					"value": "Medications List",
					"action": "Medications List",
					"description": "Retrieve or search patient medications",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/medications"
						}
					}
				},
				{
					"name": "Medications Create",
					"value": "Medications Create",
					"action": "Medications Create",
					"description": "Create patient medications",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/medications"
						}
					}
				},
				{
					"name": "Medications Read",
					"value": "Medications Read",
					"action": "Medications Read",
					"description": "Retrieve an existing patient medications",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/medications/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Medications Partial Update",
					"value": "Medications Partial Update",
					"action": "Medications Partial Update",
					"description": "Update an existing patient medications",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/medications/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Medications Update",
					"value": "Medications Update",
					"action": "Medications Update",
					"description": "Update an existing patient medications",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/medications/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Medications Append To Pharmacy Note",
					"value": "Medications Append To Pharmacy Note",
					"action": "Medications Append To Pharmacy Note",
					"description": "Append a message to the \"pharmacy_note\" section of the prescription, in a new paragraph",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/medications/{{$parameter[\"id\"]}}/append_to_pharmacy_note"
						}
					}
				},
				{
					"name": "Patient Communications List",
					"value": "Patient Communications List",
					"action": "Patient Communications List",
					"description": "Retrieve or search patient communications for CQM",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_communications"
						}
					}
				},
				{
					"name": "Patient Communications Create",
					"value": "Patient Communications Create",
					"action": "Patient Communications Create",
					"description": "Create patient communication for CQM",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/patient_communications"
						}
					}
				},
				{
					"name": "Patient Communications Read",
					"value": "Patient Communications Read",
					"action": "Patient Communications Read",
					"description": "Retrieve an existing patient communication for CQM",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_communications/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Communications Partial Update",
					"value": "Patient Communications Partial Update",
					"action": "Patient Communications Partial Update",
					"description": "Update an existing patient communication for CQM",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/patient_communications/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Communications Update",
					"value": "Patient Communications Update",
					"action": "Patient Communications Update",
					"description": "Update an existing patient communication for CQM",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/patient_communications/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Flag Types List",
					"value": "Patient Flag Types List",
					"action": "Patient Flag Types List",
					"description": "Retrieve or search patient flag types",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_flag_types"
						}
					}
				},
				{
					"name": "Patient Flag Types Create",
					"value": "Patient Flag Types Create",
					"action": "Patient Flag Types Create",
					"description": "Create patient flag types",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/patient_flag_types"
						}
					}
				},
				{
					"name": "Patient Flag Types Read",
					"value": "Patient Flag Types Read",
					"action": "Patient Flag Types Read",
					"description": "Retrieve an existing patient flag type",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_flag_types/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Flag Types Partial Update",
					"value": "Patient Flag Types Partial Update",
					"action": "Patient Flag Types Partial Update",
					"description": "Update an existing patient flag type",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/patient_flag_types/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Flag Types Update",
					"value": "Patient Flag Types Update",
					"action": "Patient Flag Types Update",
					"description": "Update an existing patient flag type",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/patient_flag_types/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Interventions List",
					"value": "Patient Interventions List",
					"action": "Patient Interventions List",
					"description": "Retrieve or search patient interventions for CQM",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_interventions"
						}
					}
				},
				{
					"name": "Patient Interventions Create",
					"value": "Patient Interventions Create",
					"action": "Patient Interventions Create",
					"description": "Create patient intervention for CQM",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/patient_interventions"
						}
					}
				},
				{
					"name": "Patient Interventions Read",
					"value": "Patient Interventions Read",
					"action": "Patient Interventions Read",
					"description": "Retrieve an existing patient intervention for CQM",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_interventions/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Interventions Partial Update",
					"value": "Patient Interventions Partial Update",
					"action": "Patient Interventions Partial Update",
					"description": "Update an existing patient intervention for CQM",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/patient_interventions/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Interventions Update",
					"value": "Patient Interventions Update",
					"action": "Patient Interventions Update",
					"description": "Update an existing patient intervention for CQM",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/patient_interventions/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Lab Results List",
					"value": "Patient Lab Results List",
					"action": "Patient Lab Results List",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_lab_results"
						}
					}
				},
				{
					"name": "Patient Lab Results Create",
					"value": "Patient Lab Results Create",
					"action": "Patient Lab Results Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/patient_lab_results"
						}
					}
				},
				{
					"name": "Patient Lab Results Delete",
					"value": "Patient Lab Results Delete",
					"action": "Patient Lab Results Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/patient_lab_results/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Lab Results Read",
					"value": "Patient Lab Results Read",
					"action": "Patient Lab Results Read",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_lab_results/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Lab Results Partial Update",
					"value": "Patient Lab Results Partial Update",
					"action": "Patient Lab Results Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/patient_lab_results/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Lab Results Update",
					"value": "Patient Lab Results Update",
					"action": "Patient Lab Results Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/patient_lab_results/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Messages List",
					"value": "Patient Messages List",
					"action": "Patient Messages List",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_messages"
						}
					}
				},
				{
					"name": "Patient Messages Create",
					"value": "Patient Messages Create",
					"action": "Patient Messages Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/patient_messages"
						}
					}
				},
				{
					"name": "Patient Messages Read",
					"value": "Patient Messages Read",
					"action": "Patient Messages Read",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_messages/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Messages Partial Update",
					"value": "Patient Messages Partial Update",
					"action": "Patient Messages Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/patient_messages/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Messages Update",
					"value": "Patient Messages Update",
					"action": "Patient Messages Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/patient_messages/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Physical Exams List",
					"value": "Patient Physical Exams List",
					"action": "Patient Physical Exams List",
					"description": "Retrieve or search patient physical exams for CQM",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_physical_exams"
						}
					}
				},
				{
					"name": "Patient Physical Exams Create",
					"value": "Patient Physical Exams Create",
					"action": "Patient Physical Exams Create",
					"description": "Create patient physical exam for CQM",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/patient_physical_exams"
						}
					}
				},
				{
					"name": "Patient Physical Exams Read",
					"value": "Patient Physical Exams Read",
					"action": "Patient Physical Exams Read",
					"description": "Retrieve an existing patient physical exam for CQM",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_physical_exams/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Physical Exams Partial Update",
					"value": "Patient Physical Exams Partial Update",
					"action": "Patient Physical Exams Partial Update",
					"description": "Update an existing patient physical exam for CQM",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/patient_physical_exams/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Physical Exams Update",
					"value": "Patient Physical Exams Update",
					"action": "Patient Physical Exams Update",
					"description": "Update an existing patient physical exam for CQM",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/patient_physical_exams/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Risk Assessments List",
					"value": "Patient Risk Assessments List",
					"action": "Patient Risk Assessments List",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_risk_assessments"
						}
					}
				},
				{
					"name": "Patient Risk Assessments Create",
					"value": "Patient Risk Assessments Create",
					"action": "Patient Risk Assessments Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/patient_risk_assessments"
						}
					}
				},
				{
					"name": "Patient Risk Assessments Read",
					"value": "Patient Risk Assessments Read",
					"action": "Patient Risk Assessments Read",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_risk_assessments/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Risk Assessments Partial Update",
					"value": "Patient Risk Assessments Partial Update",
					"action": "Patient Risk Assessments Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/patient_risk_assessments/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Risk Assessments Update",
					"value": "Patient Risk Assessments Update",
					"action": "Patient Risk Assessments Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/patient_risk_assessments/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Vaccine Records List",
					"value": "Patient Vaccine Records List",
					"action": "Patient Vaccine Records List",
					"description": "Retrieve or search patient vaccine records",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_vaccine_records"
						}
					}
				},
				{
					"name": "Patient Vaccine Records Create",
					"value": "Patient Vaccine Records Create",
					"action": "Patient Vaccine Records Create",
					"description": "Create patient vaccine records",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/patient_vaccine_records"
						}
					}
				},
				{
					"name": "Patient Vaccine Records Read",
					"value": "Patient Vaccine Records Read",
					"action": "Patient Vaccine Records Read",
					"description": "Retrieve an existing patient vaccine records",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patient_vaccine_records/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Vaccine Records Partial Update",
					"value": "Patient Vaccine Records Partial Update",
					"action": "Patient Vaccine Records Partial Update",
					"description": "Update an existing patient vaccine records",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/patient_vaccine_records/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patient Vaccine Records Update",
					"value": "Patient Vaccine Records Update",
					"action": "Patient Vaccine Records Update",
					"description": "Update an existing patient vaccine records",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/patient_vaccine_records/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patients List",
					"value": "Patients List",
					"action": "Patients List",
					"description": "Retrieve or search patients",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patients"
						}
					}
				},
				{
					"name": "Patients Create",
					"value": "Patients Create",
					"action": "Patients Create",
					"description": "Create patient",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/patients"
						}
					}
				},
				{
					"name": "Patients Delete",
					"value": "Patients Delete",
					"action": "Patients Delete",
					"description": "Delete an existing patient",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/patients/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patients Read",
					"value": "Patients Read",
					"action": "Patients Read",
					"description": "Retrieve an existing patient",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patients/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patients Partial Update",
					"value": "Patients Partial Update",
					"action": "Patients Partial Update",
					"description": "Update an existing patient",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/patients/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patients Update",
					"value": "Patients Update",
					"action": "Patients Update",
					"description": "Update an existing patient",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/patients/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patients Ccda",
					"value": "Patients Ccda",
					"action": "Patients Ccda",
					"description": "Retrieve patient CCDA",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patients/{{$parameter[\"id\"]}}/ccda"
						}
					}
				},
				{
					"name": "Patients Onpatient Access Delete",
					"value": "Patients Onpatient Access Delete",
					"action": "Patients Onpatient Access Delete",
					"description": "Revoke sent onpatient invites",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/patients/{{$parameter[\"id\"]}}/onpatient_access"
						}
					}
				},
				{
					"name": "Patients Onpatient Access Read",
					"value": "Patients Onpatient Access Read",
					"action": "Patients Onpatient Access Read",
					"description": "Retrieve or search existing onpatient access invites",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patients/{{$parameter[\"id\"]}}/onpatient_access"
						}
					}
				},
				{
					"name": "Patients Onpatient Access Create",
					"value": "Patients Onpatient Access Create",
					"action": "Patients Onpatient Access Create",
					"description": "Send new onpatient invite to patient",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/patients/{{$parameter[\"id\"]}}/onpatient_access"
						}
					}
				},
				{
					"name": "Patients Qrda 1",
					"value": "Patients Qrda 1",
					"action": "Patients Qrda 1",
					"description": "Retrieve patient QRDA1",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patients/{{$parameter[\"id\"]}}/qrda1"
						}
					}
				},
				{
					"name": "Patients Summary List",
					"value": "Patients Summary List",
					"action": "Patients Summary List",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patients_summary"
						}
					}
				},
				{
					"name": "Patients Summary Create",
					"value": "Patients Summary Create",
					"action": "Patients Summary Create",
					"description": "",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/patients_summary"
						}
					}
				},
				{
					"name": "Patients Summary Delete",
					"value": "Patients Summary Delete",
					"action": "Patients Summary Delete",
					"description": "",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/patients_summary/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patients Summary Read",
					"value": "Patients Summary Read",
					"action": "Patients Summary Read",
					"description": "",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/patients_summary/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patients Summary Partial Update",
					"value": "Patients Summary Partial Update",
					"action": "Patients Summary Partial Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/patients_summary/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Patients Summary Update",
					"value": "Patients Summary Update",
					"action": "Patients Summary Update",
					"description": "",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/patients_summary/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Prescription Messages List",
					"value": "Prescription Messages List",
					"action": "Prescription Messages List",
					"description": "Retrieve or search prescription messages",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/prescription_messages"
						}
					}
				},
				{
					"name": "Prescription Messages Read",
					"value": "Prescription Messages Read",
					"action": "Prescription Messages Read",
					"description": "Retrieve an existing prescription message",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/prescription_messages/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Problems List",
					"value": "Problems List",
					"action": "Problems List",
					"description": "Retrieve or search patient problems",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/problems"
						}
					}
				},
				{
					"name": "Problems Create",
					"value": "Problems Create",
					"action": "Problems Create",
					"description": "Create patient problems",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/problems"
						}
					}
				},
				{
					"name": "Problems Read",
					"value": "Problems Read",
					"action": "Problems Read",
					"description": "Retrieve an existing patient problems",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/problems/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Problems Partial Update",
					"value": "Problems Partial Update",
					"action": "Problems Partial Update",
					"description": "Update an existing patient problems",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/problems/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Problems Update",
					"value": "Problems Update",
					"action": "Problems Update",
					"description": "Update an existing patient problems",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/problems/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Reminder Profiles List",
					"value": "Reminder Profiles List",
					"action": "Reminder Profiles List",
					"description": "Retrieve or search reminder profiles",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/reminder_profiles"
						}
					}
				},
				{
					"name": "Reminder Profiles Create",
					"value": "Reminder Profiles Create",
					"action": "Reminder Profiles Create",
					"description": "Create reminder profile",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/reminder_profiles"
						}
					}
				},
				{
					"name": "Reminder Profiles Delete",
					"value": "Reminder Profiles Delete",
					"action": "Reminder Profiles Delete",
					"description": "Delete an existing reminder profile",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/reminder_profiles/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Reminder Profiles Read",
					"value": "Reminder Profiles Read",
					"action": "Reminder Profiles Read",
					"description": "Retrieve an existing reminder profile",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/reminder_profiles/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Reminder Profiles Partial Update",
					"value": "Reminder Profiles Partial Update",
					"action": "Reminder Profiles Partial Update",
					"description": "Update an existing reminder profile",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/reminder_profiles/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Reminder Profiles Update",
					"value": "Reminder Profiles Update",
					"action": "Reminder Profiles Update",
					"description": "Update an existing reminder profile",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/reminder_profiles/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Sublabs List",
					"value": "Sublabs List",
					"action": "Sublabs List",
					"description": "Retrieve or search sub vendors",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/sublabs"
						}
					}
				},
				{
					"name": "Sublabs Create",
					"value": "Sublabs Create",
					"action": "Sublabs Create",
					"description": "Create sub-vendors\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/api/sublabs"
						}
					}
				},
				{
					"name": "Sublabs Delete",
					"value": "Sublabs Delete",
					"action": "Sublabs Delete",
					"description": "Delete an existing sub vendor",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/api/sublabs/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Sublabs Read",
					"value": "Sublabs Read",
					"action": "Sublabs Read",
					"description": "Retrieve an existing sub vendor",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/sublabs/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Sublabs Partial Update",
					"value": "Sublabs Partial Update",
					"action": "Sublabs Partial Update",
					"description": "Update an existing sub vendor",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/api/sublabs/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Sublabs Update",
					"value": "Sublabs Update",
					"action": "Sublabs Update",
					"description": "Update an existing sub vendor",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/api/sublabs/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/allergies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Allergies List"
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
						"Clinical"
					],
					"operation": [
						"Allergies List"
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
						"Clinical"
					],
					"operation": [
						"Allergies List"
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
						"Clinical"
					],
					"operation": [
						"Allergies List"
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
						"Clinical"
					],
					"operation": [
						"Allergies List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/allergies",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Allergies Create"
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
						"Clinical"
					],
					"operation": [
						"Allergies Create"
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
						"Clinical"
					],
					"operation": [
						"Allergies Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/allergies/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Allergies Read"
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
						"Clinical"
					],
					"operation": [
						"Allergies Read"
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
						"Clinical"
					],
					"operation": [
						"Allergies Read"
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
						"Clinical"
					],
					"operation": [
						"Allergies Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/allergies/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Allergies Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Allergies Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Allergies Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Allergies Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/allergies/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Allergies Update"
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
						"Clinical"
					],
					"operation": [
						"Allergies Update"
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
						"Clinical"
					],
					"operation": [
						"Allergies Update"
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
						"Clinical"
					],
					"operation": [
						"Allergies Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/amendments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Amendments List"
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
						"Clinical"
					],
					"operation": [
						"Amendments List"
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
						"Clinical"
					],
					"operation": [
						"Amendments List"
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
						"Clinical"
					],
					"operation": [
						"Amendments List"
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
						"Clinical"
					],
					"operation": [
						"Amendments List"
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
						"Clinical"
					],
					"operation": [
						"Amendments List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/amendments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Amendments Create"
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
						"Clinical"
					],
					"operation": [
						"Amendments Create"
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
						"Clinical"
					],
					"operation": [
						"Amendments Create"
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
						"Clinical"
					],
					"operation": [
						"Amendments Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/amendments/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Amendments Delete"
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
						"Clinical"
					],
					"operation": [
						"Amendments Delete"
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
						"Clinical"
					],
					"operation": [
						"Amendments Delete"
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
						"Clinical"
					],
					"operation": [
						"Amendments Delete"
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
						"Clinical"
					],
					"operation": [
						"Amendments Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/amendments/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Amendments Read"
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
						"Clinical"
					],
					"operation": [
						"Amendments Read"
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
						"Clinical"
					],
					"operation": [
						"Amendments Read"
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
						"Clinical"
					],
					"operation": [
						"Amendments Read"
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
						"Clinical"
					],
					"operation": [
						"Amendments Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/amendments/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Amendments Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Amendments Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Amendments Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Amendments Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Amendments Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/amendments/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Amendments Update"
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
						"Clinical"
					],
					"operation": [
						"Amendments Update"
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
						"Clinical"
					],
					"operation": [
						"Amendments Update"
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
						"Clinical"
					],
					"operation": [
						"Amendments Update"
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
						"Clinical"
					],
					"operation": [
						"Amendments Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/appointment_profiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Profiles List"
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
						"Clinical"
					],
					"operation": [
						"Appointment Profiles List"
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
						"Clinical"
					],
					"operation": [
						"Appointment Profiles List"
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
						"Clinical"
					],
					"operation": [
						"Appointment Profiles List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/appointment_profiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Profiles Create"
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
						"Clinical"
					],
					"operation": [
						"Appointment Profiles Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/appointment_profiles/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Profiles Delete"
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
						"Clinical"
					],
					"operation": [
						"Appointment Profiles Delete"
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
						"Clinical"
					],
					"operation": [
						"Appointment Profiles Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/appointment_profiles/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Profiles Read"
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
						"Clinical"
					],
					"operation": [
						"Appointment Profiles Read"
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
						"Clinical"
					],
					"operation": [
						"Appointment Profiles Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/appointment_profiles/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Profiles Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Appointment Profiles Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Appointment Profiles Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/appointment_profiles/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Profiles Update"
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
						"Clinical"
					],
					"operation": [
						"Appointment Profiles Update"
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
						"Clinical"
					],
					"operation": [
						"Appointment Profiles Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/appointment_templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Templates List"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates List"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates List"
					]
				}
			}
		},
		{
			"displayName": "Profile",
			"name": "profile",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "profile",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Templates List"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates List"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/appointment_templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Templates Create"
					]
				}
			}
		},
		{
			"displayName": "Profile",
			"name": "profile",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "profile",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Templates Create"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates Create"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/appointment_templates/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Templates Delete"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates Delete"
					]
				}
			}
		},
		{
			"displayName": "Profile",
			"name": "profile",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "profile",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Templates Delete"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates Delete"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/appointment_templates/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Templates Read"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates Read"
					]
				}
			}
		},
		{
			"displayName": "Profile",
			"name": "profile",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "profile",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Templates Read"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates Read"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/appointment_templates/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Templates Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Profile",
			"name": "profile",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "profile",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Templates Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/appointment_templates/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Templates Update"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates Update"
					]
				}
			}
		},
		{
			"displayName": "Profile",
			"name": "profile",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "profile",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointment Templates Update"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates Update"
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
						"Clinical"
					],
					"operation": [
						"Appointment Templates Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/appointments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments List"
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
						"Clinical"
					],
					"operation": [
						"Appointments List"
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
						"Clinical"
					],
					"operation": [
						"Appointments List"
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
						"Clinical"
					],
					"operation": [
						"Appointments List"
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
						"Clinical"
					],
					"operation": [
						"Appointments List"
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
						"Clinical"
					],
					"operation": [
						"Appointments List"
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
						"Clinical"
					],
					"operation": [
						"Appointments List"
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
						"Clinical"
					],
					"operation": [
						"Appointments List"
					]
				}
			}
		},
		{
			"displayName": "Date Range",
			"name": "date_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments List"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/appointments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments Create"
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
						"Clinical"
					],
					"operation": [
						"Appointments Create"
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
						"Clinical"
					],
					"operation": [
						"Appointments Create"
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
						"Clinical"
					],
					"operation": [
						"Appointments Create"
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
						"Clinical"
					],
					"operation": [
						"Appointments Create"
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
						"Clinical"
					],
					"operation": [
						"Appointments Create"
					]
				}
			}
		},
		{
			"displayName": "Date Range",
			"name": "date_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments Create"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/appointments/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments Delete"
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
						"Clinical"
					],
					"operation": [
						"Appointments Delete"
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
						"Clinical"
					],
					"operation": [
						"Appointments Delete"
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
						"Clinical"
					],
					"operation": [
						"Appointments Delete"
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
						"Clinical"
					],
					"operation": [
						"Appointments Delete"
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
						"Clinical"
					],
					"operation": [
						"Appointments Delete"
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
						"Clinical"
					],
					"operation": [
						"Appointments Delete"
					]
				}
			}
		},
		{
			"displayName": "Date Range",
			"name": "date_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments Delete"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/appointments/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments Read"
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
						"Clinical"
					],
					"operation": [
						"Appointments Read"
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
						"Clinical"
					],
					"operation": [
						"Appointments Read"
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
						"Clinical"
					],
					"operation": [
						"Appointments Read"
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
						"Clinical"
					],
					"operation": [
						"Appointments Read"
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
						"Clinical"
					],
					"operation": [
						"Appointments Read"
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
						"Clinical"
					],
					"operation": [
						"Appointments Read"
					]
				}
			}
		},
		{
			"displayName": "Date Range",
			"name": "date_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments Read"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/appointments/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Appointments Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Appointments Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Appointments Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Appointments Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Appointments Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Appointments Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Date Range",
			"name": "date_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/appointments/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments Update"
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
						"Clinical"
					],
					"operation": [
						"Appointments Update"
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
						"Clinical"
					],
					"operation": [
						"Appointments Update"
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
						"Clinical"
					],
					"operation": [
						"Appointments Update"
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
						"Clinical"
					],
					"operation": [
						"Appointments Update"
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
						"Clinical"
					],
					"operation": [
						"Appointments Update"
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
						"Clinical"
					],
					"operation": [
						"Appointments Update"
					]
				}
			}
		},
		{
			"displayName": "Date Range",
			"name": "date_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments Update"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Appointments Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/care_plans",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Care Plans List"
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
						"Clinical"
					],
					"operation": [
						"Care Plans List"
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
						"Clinical"
					],
					"operation": [
						"Care Plans List"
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
						"Clinical"
					],
					"operation": [
						"Care Plans List"
					]
				}
			}
		},
		{
			"displayName": "Plan Type",
			"name": "plan_type",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "plan_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Care Plans List"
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
						"Clinical"
					],
					"operation": [
						"Care Plans List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/care_plans/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Care Plans Read"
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
						"Clinical"
					],
					"operation": [
						"Care Plans Read"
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
						"Clinical"
					],
					"operation": [
						"Care Plans Read"
					]
				}
			}
		},
		{
			"displayName": "Plan Type",
			"name": "plan_type",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "plan_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Care Plans Read"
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
						"Clinical"
					],
					"operation": [
						"Care Plans Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/care_team_members",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Care Team Members List"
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
						"Clinical"
					],
					"operation": [
						"Care Team Members List"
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
						"Clinical"
					],
					"operation": [
						"Care Team Members List"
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
						"Clinical"
					],
					"operation": [
						"Care Team Members List"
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
						"Clinical"
					],
					"operation": [
						"Care Team Members List"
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
						"Clinical"
					],
					"operation": [
						"Care Team Members List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/care_team_members/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Care Team Members Read"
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
						"Clinical"
					],
					"operation": [
						"Care Team Members Read"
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
						"Clinical"
					],
					"operation": [
						"Care Team Members Read"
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
						"Clinical"
					],
					"operation": [
						"Care Team Members Read"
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
						"Clinical"
					],
					"operation": [
						"Care Team Members Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/claim_billing_notes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Claim Billing Notes List"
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
						"Clinical"
					],
					"operation": [
						"Claim Billing Notes List"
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
						"Clinical"
					],
					"operation": [
						"Claim Billing Notes List"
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
						"Clinical"
					],
					"operation": [
						"Claim Billing Notes List"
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
						"Clinical"
					],
					"operation": [
						"Claim Billing Notes List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/claim_billing_notes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Claim Billing Notes Create"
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
						"Clinical"
					],
					"operation": [
						"Claim Billing Notes Create"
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
						"Clinical"
					],
					"operation": [
						"Claim Billing Notes Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/claim_billing_notes/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Claim Billing Notes Read"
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
						"Clinical"
					],
					"operation": [
						"Claim Billing Notes Read"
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
						"Clinical"
					],
					"operation": [
						"Claim Billing Notes Read"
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
						"Clinical"
					],
					"operation": [
						"Claim Billing Notes Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/clinical_note_field_types",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Types List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Types List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Types List"
					]
				}
			}
		},
		{
			"displayName": "Clinical Note Template",
			"name": "clinical_note_template",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "clinical_note_template",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Types List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Types List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/clinical_note_field_types/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Types Read"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Types Read"
					]
				}
			}
		},
		{
			"displayName": "Clinical Note Template",
			"name": "clinical_note_template",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "clinical_note_template",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Types Read"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Types Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/clinical_note_field_values",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values List"
					]
				}
			}
		},
		{
			"displayName": "Clinical Note Field",
			"name": "clinical_note_field",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "clinical_note_field",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values List"
					]
				}
			}
		},
		{
			"displayName": "Clinical Note Template",
			"name": "clinical_note_template",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "clinical_note_template",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/clinical_note_field_values",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Create"
					]
				}
			}
		},
		{
			"displayName": "Clinical Note Field",
			"name": "clinical_note_field",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "clinical_note_field",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Create"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Create"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Create"
					]
				}
			}
		},
		{
			"displayName": "Clinical Note Template",
			"name": "clinical_note_template",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "clinical_note_template",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Create"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/clinical_note_field_values/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Read"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Read"
					]
				}
			}
		},
		{
			"displayName": "Clinical Note Field",
			"name": "clinical_note_field",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "clinical_note_field",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Read"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Read"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Read"
					]
				}
			}
		},
		{
			"displayName": "Clinical Note Template",
			"name": "clinical_note_template",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "clinical_note_template",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Read"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/clinical_note_field_values/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Clinical Note Field",
			"name": "clinical_note_field",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "clinical_note_field",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Clinical Note Template",
			"name": "clinical_note_template",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "clinical_note_template",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/clinical_note_field_values/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Update"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Update"
					]
				}
			}
		},
		{
			"displayName": "Clinical Note Field",
			"name": "clinical_note_field",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "clinical_note_field",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Update"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Update"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Update"
					]
				}
			}
		},
		{
			"displayName": "Clinical Note Template",
			"name": "clinical_note_template",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "clinical_note_template",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Update"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Field Values Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/clinical_note_templates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Templates List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Templates List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Templates List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Templates List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/clinical_note_templates/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Note Templates Read"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Templates Read"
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
						"Clinical"
					],
					"operation": [
						"Clinical Note Templates Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/clinical_notes",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Notes List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Notes List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Notes List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Notes List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Notes List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Notes List"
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
						"Clinical"
					],
					"operation": [
						"Clinical Notes List"
					]
				}
			}
		},
		{
			"displayName": "Date Range",
			"name": "date_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Notes List"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Notes List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/clinical_notes/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Notes Read"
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
						"Clinical"
					],
					"operation": [
						"Clinical Notes Read"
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
						"Clinical"
					],
					"operation": [
						"Clinical Notes Read"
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
						"Clinical"
					],
					"operation": [
						"Clinical Notes Read"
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
						"Clinical"
					],
					"operation": [
						"Clinical Notes Read"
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
						"Clinical"
					],
					"operation": [
						"Clinical Notes Read"
					]
				}
			}
		},
		{
			"displayName": "Date Range",
			"name": "date_range",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_range",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Notes Read"
					]
				}
			}
		},
		{
			"displayName": "Date",
			"name": "date",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Clinical Notes Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/consent_forms",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Consent Forms List"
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
						"Clinical"
					],
					"operation": [
						"Consent Forms List"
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
						"Clinical"
					],
					"operation": [
						"Consent Forms List"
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
						"Clinical"
					],
					"operation": [
						"Consent Forms List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/consent_forms",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Consent Forms Create"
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
						"Clinical"
					],
					"operation": [
						"Consent Forms Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/consent_forms/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Consent Forms Read"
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
						"Clinical"
					],
					"operation": [
						"Consent Forms Read"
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
						"Clinical"
					],
					"operation": [
						"Consent Forms Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/consent_forms/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Consent Forms Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Consent Forms Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Consent Forms Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/consent_forms/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Consent Forms Update"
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
						"Clinical"
					],
					"operation": [
						"Consent Forms Update"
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
						"Clinical"
					],
					"operation": [
						"Consent Forms Update"
					]
				}
			}
		},
		{
			"displayName": "POST /api/consent_forms/{id}/apply_to_appointment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Consent Forms Apply To Appointment"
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
						"Clinical"
					],
					"operation": [
						"Consent Forms Apply To Appointment"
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
						"Clinical"
					],
					"operation": [
						"Consent Forms Apply To Appointment"
					]
				}
			}
		},
		{
			"displayName": "POST /api/consent_forms/{id}/unapply_from_appointment",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Consent Forms Unapply From Appointment"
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
						"Clinical"
					],
					"operation": [
						"Consent Forms Unapply From Appointment"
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
						"Clinical"
					],
					"operation": [
						"Consent Forms Unapply From Appointment"
					]
				}
			}
		},
		{
			"displayName": "GET /api/custom_appointment_fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Custom Appointment Fields List"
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
						"Clinical"
					],
					"operation": [
						"Custom Appointment Fields List"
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
						"Clinical"
					],
					"operation": [
						"Custom Appointment Fields List"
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
						"Clinical"
					],
					"operation": [
						"Custom Appointment Fields List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/custom_appointment_fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Custom Appointment Fields Create"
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
						"Clinical"
					],
					"operation": [
						"Custom Appointment Fields Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/custom_appointment_fields/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Custom Appointment Fields Read"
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
						"Clinical"
					],
					"operation": [
						"Custom Appointment Fields Read"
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
						"Clinical"
					],
					"operation": [
						"Custom Appointment Fields Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/custom_appointment_fields/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Custom Appointment Fields Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Custom Appointment Fields Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Custom Appointment Fields Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/custom_appointment_fields/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Custom Appointment Fields Update"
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
						"Clinical"
					],
					"operation": [
						"Custom Appointment Fields Update"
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
						"Clinical"
					],
					"operation": [
						"Custom Appointment Fields Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/custom_demographics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Custom Demographics List"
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
						"Clinical"
					],
					"operation": [
						"Custom Demographics List"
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
						"Clinical"
					],
					"operation": [
						"Custom Demographics List"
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
						"Clinical"
					],
					"operation": [
						"Custom Demographics List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/custom_demographics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Custom Demographics Create"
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
						"Clinical"
					],
					"operation": [
						"Custom Demographics Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/custom_demographics/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Custom Demographics Read"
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
						"Clinical"
					],
					"operation": [
						"Custom Demographics Read"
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
						"Clinical"
					],
					"operation": [
						"Custom Demographics Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/custom_demographics/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Custom Demographics Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Custom Demographics Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Custom Demographics Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/custom_demographics/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Custom Demographics Update"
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
						"Clinical"
					],
					"operation": [
						"Custom Demographics Update"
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
						"Clinical"
					],
					"operation": [
						"Custom Demographics Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/custom_vitals",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Custom Vitals List"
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
						"Clinical"
					],
					"operation": [
						"Custom Vitals List"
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
						"Clinical"
					],
					"operation": [
						"Custom Vitals List"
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
						"Clinical"
					],
					"operation": [
						"Custom Vitals List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/custom_vitals/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Custom Vitals Read"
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
						"Clinical"
					],
					"operation": [
						"Custom Vitals Read"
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
						"Clinical"
					],
					"operation": [
						"Custom Vitals Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/documents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Documents List"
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
						"Clinical"
					],
					"operation": [
						"Documents List"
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
						"Clinical"
					],
					"operation": [
						"Documents List"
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
						"Clinical"
					],
					"operation": [
						"Documents List"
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
						"Clinical"
					],
					"operation": [
						"Documents List"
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
						"Clinical"
					],
					"operation": [
						"Documents List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/documents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Documents Create"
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
						"Clinical"
					],
					"operation": [
						"Documents Create"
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
						"Clinical"
					],
					"operation": [
						"Documents Create"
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
						"Clinical"
					],
					"operation": [
						"Documents Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/documents/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Documents Delete"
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
						"Clinical"
					],
					"operation": [
						"Documents Delete"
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
						"Clinical"
					],
					"operation": [
						"Documents Delete"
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
						"Clinical"
					],
					"operation": [
						"Documents Delete"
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
						"Clinical"
					],
					"operation": [
						"Documents Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/documents/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Documents Read"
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
						"Clinical"
					],
					"operation": [
						"Documents Read"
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
						"Clinical"
					],
					"operation": [
						"Documents Read"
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
						"Clinical"
					],
					"operation": [
						"Documents Read"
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
						"Clinical"
					],
					"operation": [
						"Documents Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/documents/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Documents Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Documents Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Documents Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Documents Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Documents Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/documents/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Documents Update"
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
						"Clinical"
					],
					"operation": [
						"Documents Update"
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
						"Clinical"
					],
					"operation": [
						"Documents Update"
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
						"Clinical"
					],
					"operation": [
						"Documents Update"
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
						"Clinical"
					],
					"operation": [
						"Documents Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/eobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Eobs List"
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
						"Clinical"
					],
					"operation": [
						"Eobs List"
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
						"Clinical"
					],
					"operation": [
						"Eobs List"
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
						"Clinical"
					],
					"operation": [
						"Eobs List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/eobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Eobs Create"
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
						"Clinical"
					],
					"operation": [
						"Eobs Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/eobs/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Eobs Read"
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
						"Clinical"
					],
					"operation": [
						"Eobs Read"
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
						"Clinical"
					],
					"operation": [
						"Eobs Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/fee_schedules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Fee Schedules List"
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
						"Clinical"
					],
					"operation": [
						"Fee Schedules List"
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
						"Clinical"
					],
					"operation": [
						"Fee Schedules List"
					]
				}
			}
		},
		{
			"displayName": "Code",
			"name": "code",
			"description": "",
			"default": "",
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
						"Clinical"
					],
					"operation": [
						"Fee Schedules List"
					]
				}
			}
		},
		{
			"displayName": "Code Type",
			"name": "code_type",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "code_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Fee Schedules List"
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
						"Clinical"
					],
					"operation": [
						"Fee Schedules List"
					]
				}
			}
		},
		{
			"displayName": "Payer ID",
			"name": "payer_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "payer_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Fee Schedules List"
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
						"Clinical"
					],
					"operation": [
						"Fee Schedules List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/fee_schedules/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Fee Schedules Read"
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
						"Clinical"
					],
					"operation": [
						"Fee Schedules Read"
					]
				}
			}
		},
		{
			"displayName": "Code",
			"name": "code",
			"description": "",
			"default": "",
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
						"Clinical"
					],
					"operation": [
						"Fee Schedules Read"
					]
				}
			}
		},
		{
			"displayName": "Code Type",
			"name": "code_type",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "code_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Fee Schedules Read"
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
						"Clinical"
					],
					"operation": [
						"Fee Schedules Read"
					]
				}
			}
		},
		{
			"displayName": "Payer ID",
			"name": "payer_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "payer_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Fee Schedules Read"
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
						"Clinical"
					],
					"operation": [
						"Fee Schedules Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/implantable_devices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Implantable Devices List"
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
						"Clinical"
					],
					"operation": [
						"Implantable Devices List"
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
						"Clinical"
					],
					"operation": [
						"Implantable Devices List"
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
						"Clinical"
					],
					"operation": [
						"Implantable Devices List"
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
						"Clinical"
					],
					"operation": [
						"Implantable Devices List"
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
						"Clinical"
					],
					"operation": [
						"Implantable Devices List"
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
						"Clinical"
					],
					"operation": [
						"Implantable Devices List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/implantable_devices/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Implantable Devices Read"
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
						"Clinical"
					],
					"operation": [
						"Implantable Devices Read"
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
						"Clinical"
					],
					"operation": [
						"Implantable Devices Read"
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
						"Clinical"
					],
					"operation": [
						"Implantable Devices Read"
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
						"Clinical"
					],
					"operation": [
						"Implantable Devices Read"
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
						"Clinical"
					],
					"operation": [
						"Implantable Devices Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/insurances",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Insurances List"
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
						"Clinical"
					],
					"operation": [
						"Insurances List"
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
						"Clinical"
					],
					"operation": [
						"Insurances List"
					]
				}
			}
		},
		{
			"displayName": "Payer Type",
			"name": "payer_type",
			"required": true,
			"description": "One of `\"emdeon\"`, `\"gateway\"`, `\"ihcfa\"`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "payer_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Insurances List"
					]
				}
			}
		},
		{
			"displayName": "Term",
			"name": "term",
			"description": "Search term, which can be either a partial name, partial ID or the state.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "term",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Insurances List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/insurances/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Insurances Read"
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
						"Clinical"
					],
					"operation": [
						"Insurances Read"
					]
				}
			}
		},
		{
			"displayName": "Payer Type",
			"name": "payer_type",
			"required": true,
			"description": "One of `\"emdeon\"`, `\"gateway\"`, `\"ihcfa\"`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "payer_type",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Insurances Read"
					]
				}
			}
		},
		{
			"displayName": "Term",
			"name": "term",
			"description": "Search term, which can be either a partial name, partial ID or the state.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "term",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Insurances Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/lab_documents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Documents List"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents List"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents List"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents List"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/lab_documents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Documents Create"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents Create"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/lab_documents/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Documents Delete"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents Delete"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents Delete"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/lab_documents/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Documents Read"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents Read"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents Read"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/lab_documents/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Documents Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/lab_documents/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Documents Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Documents Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/lab_orders",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Orders List"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders List"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders List"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders List"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/lab_orders",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Orders Create"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Create"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/lab_orders/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Orders Delete"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Delete"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Delete"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/lab_orders/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Orders Read"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Read"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Read"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/lab_orders/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Orders Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/lab_orders/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Orders Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/lab_orders_summary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Orders Summary List"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Summary List"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Summary List"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Summary List"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Summary List"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Summary List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/lab_orders_summary/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Orders Summary Read"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Summary Read"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Summary Read"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Summary Read"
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
						"Clinical"
					],
					"operation": [
						"Lab Orders Summary Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/lab_results",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Results List"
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
						"Clinical"
					],
					"operation": [
						"Lab Results List"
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
						"Clinical"
					],
					"operation": [
						"Lab Results List"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Results List"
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
						"Clinical"
					],
					"operation": [
						"Lab Results List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/lab_results",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Results Create"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Results Create"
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
						"Clinical"
					],
					"operation": [
						"Lab Results Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/lab_results/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Results Delete"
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
						"Clinical"
					],
					"operation": [
						"Lab Results Delete"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Results Delete"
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
						"Clinical"
					],
					"operation": [
						"Lab Results Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/lab_results/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Results Read"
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
						"Clinical"
					],
					"operation": [
						"Lab Results Read"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Results Read"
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
						"Clinical"
					],
					"operation": [
						"Lab Results Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/lab_results/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Results Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Results Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Results Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Results Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/lab_results/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Results Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Results Update"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Results Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Results Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/lab_tests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Tests List"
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
						"Clinical"
					],
					"operation": [
						"Lab Tests List"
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
						"Clinical"
					],
					"operation": [
						"Lab Tests List"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Tests List"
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
						"Clinical"
					],
					"operation": [
						"Lab Tests List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/lab_tests",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Tests Create"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Tests Create"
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
						"Clinical"
					],
					"operation": [
						"Lab Tests Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/lab_tests/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Tests Delete"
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
						"Clinical"
					],
					"operation": [
						"Lab Tests Delete"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Tests Delete"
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
						"Clinical"
					],
					"operation": [
						"Lab Tests Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/lab_tests/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Tests Read"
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
						"Clinical"
					],
					"operation": [
						"Lab Tests Read"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Tests Read"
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
						"Clinical"
					],
					"operation": [
						"Lab Tests Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/lab_tests/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Tests Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Tests Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Tests Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Tests Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/lab_tests/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Tests Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Tests Update"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Lab Tests Update"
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
						"Clinical"
					],
					"operation": [
						"Lab Tests Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/medications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Medications List"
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
						"Clinical"
					],
					"operation": [
						"Medications List"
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
						"Clinical"
					],
					"operation": [
						"Medications List"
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
						"Clinical"
					],
					"operation": [
						"Medications List"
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
						"Clinical"
					],
					"operation": [
						"Medications List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/medications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Medications Create"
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
						"Clinical"
					],
					"operation": [
						"Medications Create"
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
						"Clinical"
					],
					"operation": [
						"Medications Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/medications/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Medications Read"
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
						"Clinical"
					],
					"operation": [
						"Medications Read"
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
						"Clinical"
					],
					"operation": [
						"Medications Read"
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
						"Clinical"
					],
					"operation": [
						"Medications Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/medications/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Medications Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Medications Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Medications Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Medications Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/medications/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Medications Update"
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
						"Clinical"
					],
					"operation": [
						"Medications Update"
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
						"Clinical"
					],
					"operation": [
						"Medications Update"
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
						"Clinical"
					],
					"operation": [
						"Medications Update"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/medications/{id}/append_to_pharmacy_note",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Medications Append To Pharmacy Note"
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
						"Clinical"
					],
					"operation": [
						"Medications Append To Pharmacy Note"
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
						"Clinical"
					],
					"operation": [
						"Medications Append To Pharmacy Note"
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
						"Clinical"
					],
					"operation": [
						"Medications Append To Pharmacy Note"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_communications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Communications List"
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
						"Clinical"
					],
					"operation": [
						"Patient Communications List"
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
						"Clinical"
					],
					"operation": [
						"Patient Communications List"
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
						"Clinical"
					],
					"operation": [
						"Patient Communications List"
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
						"Clinical"
					],
					"operation": [
						"Patient Communications List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/patient_communications",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Communications Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Communications Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Communications Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_communications/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Communications Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Communications Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Communications Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Communications Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/patient_communications/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Communications Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Communications Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Communications Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Communications Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/patient_communications/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Communications Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Communications Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Communications Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Communications Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_flag_types",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Flag Types List"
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
						"Clinical"
					],
					"operation": [
						"Patient Flag Types List"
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
						"Clinical"
					],
					"operation": [
						"Patient Flag Types List"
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
						"Clinical"
					],
					"operation": [
						"Patient Flag Types List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/patient_flag_types",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Flag Types Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Flag Types Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_flag_types/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Flag Types Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Flag Types Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Flag Types Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/patient_flag_types/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Flag Types Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Flag Types Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Flag Types Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/patient_flag_types/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Flag Types Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Flag Types Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Flag Types Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_interventions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Interventions List"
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
						"Clinical"
					],
					"operation": [
						"Patient Interventions List"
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
						"Clinical"
					],
					"operation": [
						"Patient Interventions List"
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
						"Clinical"
					],
					"operation": [
						"Patient Interventions List"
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
						"Clinical"
					],
					"operation": [
						"Patient Interventions List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/patient_interventions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Interventions Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Interventions Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Interventions Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_interventions/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Interventions Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Interventions Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Interventions Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Interventions Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/patient_interventions/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Interventions Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Interventions Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Interventions Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Interventions Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/patient_interventions/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Interventions Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Interventions Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Interventions Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Interventions Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_lab_results",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Lab Results List"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results List"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results List"
					]
				}
			}
		},
		{
			"displayName": "Ordering Doctor",
			"name": "ordering_doctor",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "ordering_doctor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Lab Results List"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results List"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results List"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/patient_lab_results",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Create"
					]
				}
			}
		},
		{
			"displayName": "Ordering Doctor",
			"name": "ordering_doctor",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "ordering_doctor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/patient_lab_results/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Delete"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Delete"
					]
				}
			}
		},
		{
			"displayName": "Ordering Doctor",
			"name": "ordering_doctor",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "ordering_doctor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Delete"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Delete"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Delete"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_lab_results/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Read"
					]
				}
			}
		},
		{
			"displayName": "Ordering Doctor",
			"name": "ordering_doctor",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "ordering_doctor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/patient_lab_results/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Ordering Doctor",
			"name": "ordering_doctor",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "ordering_doctor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/patient_lab_results/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Update"
					]
				}
			}
		},
		{
			"displayName": "Ordering Doctor",
			"name": "ordering_doctor",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "ordering_doctor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Lab Results Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_messages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Messages List"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages List"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages List"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages List"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages List"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/patient_messages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Messages Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_messages/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Messages Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/patient_messages/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Messages Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/patient_messages/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Messages Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Messages Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_physical_exams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams List"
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
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams List"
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
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams List"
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
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams List"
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
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/patient_physical_exams",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_physical_exams/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/patient_physical_exams/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/patient_physical_exams/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Physical Exams Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_risk_assessments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments List"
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
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments List"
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
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments List"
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
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments List"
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
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/patient_risk_assessments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_risk_assessments/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/patient_risk_assessments/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/patient_risk_assessments/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Risk Assessments Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_vaccine_records",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records List"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records List"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records List"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records List"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records List"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records List"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/patient_vaccine_records",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Create"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patient_vaccine_records/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Read"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/patient_vaccine_records/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/patient_vaccine_records/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Update"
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
						"Clinical"
					],
					"operation": [
						"Patient Vaccine Records Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patients",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients List"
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
						"Clinical"
					],
					"operation": [
						"Patients List"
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
						"Clinical"
					],
					"operation": [
						"Patients List"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients List"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients List"
					]
				}
			}
		},
		{
			"displayName": "Preferred Language",
			"name": "preferred_language",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "preferred_language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients List"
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
						"Clinical"
					],
					"operation": [
						"Patients List"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients List"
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
						"Clinical"
					],
					"operation": [
						"Patients List"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients List"
					]
				}
			}
		},
		{
			"displayName": "Race",
			"name": "race",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "race",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients List"
					]
				}
			}
		},
		{
			"displayName": "Chart ID",
			"name": "chart_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "chart_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients List"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients List"
					]
				}
			}
		},
		{
			"displayName": "Ethnicity",
			"name": "ethnicity",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ethnicity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/patients",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Create"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Create"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Create"
					]
				}
			}
		},
		{
			"displayName": "Preferred Language",
			"name": "preferred_language",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "preferred_language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Create"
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
						"Clinical"
					],
					"operation": [
						"Patients Create"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Create"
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
						"Clinical"
					],
					"operation": [
						"Patients Create"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Create"
					]
				}
			}
		},
		{
			"displayName": "Race",
			"name": "race",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "race",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Create"
					]
				}
			}
		},
		{
			"displayName": "Chart ID",
			"name": "chart_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "chart_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Create"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Create"
					]
				}
			}
		},
		{
			"displayName": "Ethnicity",
			"name": "ethnicity",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ethnicity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/patients/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Delete"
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
						"Clinical"
					],
					"operation": [
						"Patients Delete"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Delete"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Delete"
					]
				}
			}
		},
		{
			"displayName": "Preferred Language",
			"name": "preferred_language",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "preferred_language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Delete"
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
						"Clinical"
					],
					"operation": [
						"Patients Delete"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Delete"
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
						"Clinical"
					],
					"operation": [
						"Patients Delete"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Delete"
					]
				}
			}
		},
		{
			"displayName": "Race",
			"name": "race",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "race",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Delete"
					]
				}
			}
		},
		{
			"displayName": "Chart ID",
			"name": "chart_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "chart_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Delete"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Delete"
					]
				}
			}
		},
		{
			"displayName": "Ethnicity",
			"name": "ethnicity",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ethnicity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patients/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Read"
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
						"Clinical"
					],
					"operation": [
						"Patients Read"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Read"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Read"
					]
				}
			}
		},
		{
			"displayName": "Preferred Language",
			"name": "preferred_language",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "preferred_language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Read"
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
						"Clinical"
					],
					"operation": [
						"Patients Read"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Read"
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
						"Clinical"
					],
					"operation": [
						"Patients Read"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Read"
					]
				}
			}
		},
		{
			"displayName": "Race",
			"name": "race",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "race",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Read"
					]
				}
			}
		},
		{
			"displayName": "Chart ID",
			"name": "chart_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "chart_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Read"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Read"
					]
				}
			}
		},
		{
			"displayName": "Ethnicity",
			"name": "ethnicity",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ethnicity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/patients/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patients Partial Update"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Preferred Language",
			"name": "preferred_language",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "preferred_language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patients Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patients Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Race",
			"name": "race",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "race",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Chart ID",
			"name": "chart_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "chart_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Ethnicity",
			"name": "ethnicity",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ethnicity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/patients/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Update"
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
						"Clinical"
					],
					"operation": [
						"Patients Update"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Update"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Update"
					]
				}
			}
		},
		{
			"displayName": "Preferred Language",
			"name": "preferred_language",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "preferred_language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Update"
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
						"Clinical"
					],
					"operation": [
						"Patients Update"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Update"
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
						"Clinical"
					],
					"operation": [
						"Patients Update"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Update"
					]
				}
			}
		},
		{
			"displayName": "Race",
			"name": "race",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "race",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Update"
					]
				}
			}
		},
		{
			"displayName": "Chart ID",
			"name": "chart_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "chart_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Update"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Update"
					]
				}
			}
		},
		{
			"displayName": "Ethnicity",
			"name": "ethnicity",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ethnicity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patients/{id}/ccda",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Ccda"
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
						"Clinical"
					],
					"operation": [
						"Patients Ccda"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Ccda"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Ccda"
					]
				}
			}
		},
		{
			"displayName": "Preferred Language",
			"name": "preferred_language",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "preferred_language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Ccda"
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
						"Clinical"
					],
					"operation": [
						"Patients Ccda"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Ccda"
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
						"Clinical"
					],
					"operation": [
						"Patients Ccda"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Ccda"
					]
				}
			}
		},
		{
			"displayName": "Race",
			"name": "race",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "race",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Ccda"
					]
				}
			}
		},
		{
			"displayName": "Chart ID",
			"name": "chart_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "chart_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Ccda"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Ccda"
					]
				}
			}
		},
		{
			"displayName": "Ethnicity",
			"name": "ethnicity",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ethnicity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Ccda"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/patients/{id}/onpatient_access",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Delete"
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
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Delete"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Delete"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Delete"
					]
				}
			}
		},
		{
			"displayName": "Preferred Language",
			"name": "preferred_language",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "preferred_language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Delete"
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
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Delete"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Delete"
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
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Delete"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Delete"
					]
				}
			}
		},
		{
			"displayName": "Race",
			"name": "race",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "race",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Delete"
					]
				}
			}
		},
		{
			"displayName": "Chart ID",
			"name": "chart_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "chart_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Delete"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Delete"
					]
				}
			}
		},
		{
			"displayName": "Ethnicity",
			"name": "ethnicity",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ethnicity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patients/{id}/onpatient_access",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Read"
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
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Read"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Read"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Read"
					]
				}
			}
		},
		{
			"displayName": "Preferred Language",
			"name": "preferred_language",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "preferred_language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Read"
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
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Read"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Read"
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
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Read"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Read"
					]
				}
			}
		},
		{
			"displayName": "Race",
			"name": "race",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "race",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Read"
					]
				}
			}
		},
		{
			"displayName": "Chart ID",
			"name": "chart_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "chart_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Read"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Read"
					]
				}
			}
		},
		{
			"displayName": "Ethnicity",
			"name": "ethnicity",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ethnicity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Read"
					]
				}
			}
		},
		{
			"displayName": "POST /api/patients/{id}/onpatient_access",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Create"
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
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Create"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Create"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Create"
					]
				}
			}
		},
		{
			"displayName": "Preferred Language",
			"name": "preferred_language",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "preferred_language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Create"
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
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Create"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Create"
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
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Create"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Create"
					]
				}
			}
		},
		{
			"displayName": "Race",
			"name": "race",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "race",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Create"
					]
				}
			}
		},
		{
			"displayName": "Chart ID",
			"name": "chart_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "chart_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Create"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Create"
					]
				}
			}
		},
		{
			"displayName": "Ethnicity",
			"name": "ethnicity",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ethnicity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Onpatient Access Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patients/{id}/qrda1",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Qrda 1"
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
						"Clinical"
					],
					"operation": [
						"Patients Qrda 1"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Qrda 1"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Qrda 1"
					]
				}
			}
		},
		{
			"displayName": "Preferred Language",
			"name": "preferred_language",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "preferred_language",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Qrda 1"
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
						"Clinical"
					],
					"operation": [
						"Patients Qrda 1"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Qrda 1"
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
						"Clinical"
					],
					"operation": [
						"Patients Qrda 1"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Qrda 1"
					]
				}
			}
		},
		{
			"displayName": "Race",
			"name": "race",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "race",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Qrda 1"
					]
				}
			}
		},
		{
			"displayName": "Chart ID",
			"name": "chart_id",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "chart_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Qrda 1"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Qrda 1"
					]
				}
			}
		},
		{
			"displayName": "Ethnicity",
			"name": "ethnicity",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ethnicity",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Qrda 1"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patients_summary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary List"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary List"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary List"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary List"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary List"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary List"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary List"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary List"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/patients_summary",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Create"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Create"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Create"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary Create"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Create"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary Create"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/patients_summary/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Delete"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary Delete"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Delete"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Delete"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary Delete"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Delete"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary Delete"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/patients_summary/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Read"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary Read"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Read"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Read"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary Read"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Read"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary Read"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/patients_summary/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary Partial Update"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary Partial Update"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/patients_summary/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Update"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary Update"
					]
				}
			}
		},
		{
			"displayName": "First Name",
			"name": "first_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "first_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Update"
					]
				}
			}
		},
		{
			"displayName": "Last Name",
			"name": "last_name",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "last_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Update"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary Update"
					]
				}
			}
		},
		{
			"displayName": "Gender",
			"name": "gender",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "gender",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Update"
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
						"Clinical"
					],
					"operation": [
						"Patients Summary Update"
					]
				}
			}
		},
		{
			"displayName": "Date Of Birth",
			"name": "date_of_birth",
			"description": "",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "date_of_birth",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Patients Summary Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/prescription_messages",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Prescription Messages List"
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
						"Clinical"
					],
					"operation": [
						"Prescription Messages List"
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
						"Clinical"
					],
					"operation": [
						"Prescription Messages List"
					]
				}
			}
		},
		{
			"displayName": "Parent Message",
			"name": "parent_message",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "parent_message",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Prescription Messages List"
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
						"Clinical"
					],
					"operation": [
						"Prescription Messages List"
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
						"Clinical"
					],
					"operation": [
						"Prescription Messages List"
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
						"Clinical"
					],
					"operation": [
						"Prescription Messages List"
					]
				}
			}
		},
		{
			"displayName": "GET /api/prescription_messages/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Prescription Messages Read"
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
						"Clinical"
					],
					"operation": [
						"Prescription Messages Read"
					]
				}
			}
		},
		{
			"displayName": "Parent Message",
			"name": "parent_message",
			"description": "",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "parent_message",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Prescription Messages Read"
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
						"Clinical"
					],
					"operation": [
						"Prescription Messages Read"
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
						"Clinical"
					],
					"operation": [
						"Prescription Messages Read"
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
						"Clinical"
					],
					"operation": [
						"Prescription Messages Read"
					]
				}
			}
		},
		{
			"displayName": "GET /api/problems",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Problems List"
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
						"Clinical"
					],
					"operation": [
						"Problems List"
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
						"Clinical"
					],
					"operation": [
						"Problems List"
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
						"Clinical"
					],
					"operation": [
						"Problems List"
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
						"Clinical"
					],
					"operation": [
						"Problems List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/problems",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Problems Create"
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
						"Clinical"
					],
					"operation": [
						"Problems Create"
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
						"Clinical"
					],
					"operation": [
						"Problems Create"
					]
				}
			}
		},
		{
			"displayName": "GET /api/problems/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Problems Read"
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
						"Clinical"
					],
					"operation": [
						"Problems Read"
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
						"Clinical"
					],
					"operation": [
						"Problems Read"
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
						"Clinical"
					],
					"operation": [
						"Problems Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/problems/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Problems Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Problems Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Problems Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Problems Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/problems/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Problems Update"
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
						"Clinical"
					],
					"operation": [
						"Problems Update"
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
						"Clinical"
					],
					"operation": [
						"Problems Update"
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
						"Clinical"
					],
					"operation": [
						"Problems Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/reminder_profiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Reminder Profiles List"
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
						"Clinical"
					],
					"operation": [
						"Reminder Profiles List"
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
						"Clinical"
					],
					"operation": [
						"Reminder Profiles List"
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
						"Clinical"
					],
					"operation": [
						"Reminder Profiles List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/reminder_profiles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Reminder Profiles Create"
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
						"Clinical"
					],
					"operation": [
						"Reminder Profiles Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/reminder_profiles/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Reminder Profiles Delete"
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
						"Clinical"
					],
					"operation": [
						"Reminder Profiles Delete"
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
						"Clinical"
					],
					"operation": [
						"Reminder Profiles Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/reminder_profiles/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Reminder Profiles Read"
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
						"Clinical"
					],
					"operation": [
						"Reminder Profiles Read"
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
						"Clinical"
					],
					"operation": [
						"Reminder Profiles Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/reminder_profiles/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Reminder Profiles Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Reminder Profiles Partial Update"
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
						"Clinical"
					],
					"operation": [
						"Reminder Profiles Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/reminder_profiles/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Reminder Profiles Update"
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
						"Clinical"
					],
					"operation": [
						"Reminder Profiles Update"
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
						"Clinical"
					],
					"operation": [
						"Reminder Profiles Update"
					]
				}
			}
		},
		{
			"displayName": "GET /api/sublabs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Sublabs List"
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
						"Clinical"
					],
					"operation": [
						"Sublabs List"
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
						"Clinical"
					],
					"operation": [
						"Sublabs List"
					]
				}
			}
		},
		{
			"displayName": "POST /api/sublabs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Sublabs Create"
					]
				}
			}
		},
		{
			"displayName": "DELETE /api/sublabs/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Sublabs Delete"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": 0,
			"type": "number",
			"description": "A unique integer value identifying this lab vendor location.",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Sublabs Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /api/sublabs/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Sublabs Read"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": 0,
			"type": "number",
			"description": "A unique integer value identifying this lab vendor location.",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Sublabs Read"
					]
				}
			}
		},
		{
			"displayName": "PATCH /api/sublabs/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Sublabs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": 0,
			"type": "number",
			"description": "A unique integer value identifying this lab vendor location.",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Sublabs Partial Update"
					]
				}
			}
		},
		{
			"displayName": "PUT /api/sublabs/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Sublabs Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": 0,
			"type": "number",
			"description": "A unique integer value identifying this lab vendor location.",
			"displayOptions": {
				"show": {
					"resource": [
						"Clinical"
					],
					"operation": [
						"Sublabs Update"
					]
				}
			}
		},
];
