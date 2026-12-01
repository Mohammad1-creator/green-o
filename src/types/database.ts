
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "public": {
          Tables: {
            "app_settings": {
                  Row: {
                    "factory_name": string,"id": boolean,"timezone": string,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "factory_name"?: string,"id"?: boolean,"timezone"?: string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "factory_name"?: string,"id"?: boolean,"timezone"?: string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"attachments": {
                  Row: {
                    "comment_id": string | null,"created_at": string,"deleted_at": string | null,"deleted_by": string | null,"fault_report_id": string | null,"id": string,"mime_type": string,"size_bytes": number,"storage_path": string,"task_id": string | null,"uploaded_by": string
                  }
                  ComputedFields: never
                  Insert: {
                    "comment_id"?: string | null,"created_at"?: string,"deleted_at"?: string | null,"deleted_by"?: string | null,"fault_report_id"?: string | null,"id"?: string,"mime_type": string,"size_bytes": number,"storage_path": string,"task_id"?: string | null,"uploaded_by": string
                  }
                  Update: {
                    "comment_id"?: string | null,"created_at"?: string,"deleted_at"?: string | null,"deleted_by"?: string | null,"fault_report_id"?: string | null,"id"?: string,"mime_type"?: string,"size_bytes"?: number,"storage_path"?: string,"task_id"?: string | null,"uploaded_by"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "attachments_comment_id_fkey"
      columns: ["comment_id"]
isOneToOne: false
      referencedRelation: "task_comments"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "attachments_deleted_by_fkey"
      columns: ["deleted_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "attachments_fault_report_id_fkey"
      columns: ["fault_report_id"]
isOneToOne: false
      referencedRelation: "fault_reports"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "attachments_task_id_fkey"
      columns: ["task_id"]
isOneToOne: false
      referencedRelation: "tasks"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "attachments_uploaded_by_fkey"
      columns: ["uploaded_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"backup_runs": {
                  Row: {
                    "audit_last_hash": string | null,"audit_last_id": number | null,"created_at": string,"database_bytes": number | null,"environment": string,"error": string | null,"finished_at": string,"id": string,"location": string | null,"run_url": string | null,"started_at": string,"status": Database["public"]['Enums']["backup_status"],"storage_bytes": number | null,"storage_files": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "audit_last_hash"?: string | null,"audit_last_id"?: number | null,"created_at"?: string,"database_bytes"?: number | null,"environment": string,"error"?: string | null,"finished_at"?: string,"id"?: string,"location"?: string | null,"run_url"?: string | null,"started_at": string,"status": Database["public"]['Enums']["backup_status"],"storage_bytes"?: number | null,"storage_files"?: number | null
                  }
                  Update: {
                    "audit_last_hash"?: string | null,"audit_last_id"?: number | null,"created_at"?: string,"database_bytes"?: number | null,"environment"?: string,"error"?: string | null,"finished_at"?: string,"id"?: string,"location"?: string | null,"run_url"?: string | null,"started_at"?: string,"status"?: Database["public"]['Enums']["backup_status"],"storage_bytes"?: number | null,"storage_files"?: number | null
                  }
                  Relationships: [
                    
                  ]
                },"defect_types": {
                  Row: {
                    "created_at": string,"created_by": string | null,"id": string,"is_active": boolean,"name": string,"stage_id": string | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"created_by"?: string | null,"id"?: string,"is_active"?: boolean,"name": string,"stage_id"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"created_by"?: string | null,"id"?: string,"is_active"?: boolean,"name"?: string,"stage_id"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "defect_types_stage_id_fkey"
      columns: ["stage_id"]
isOneToOne: false
      referencedRelation: "stages"
      referencedColumns: ["id"]
    }
                  ]
                },"departments": {
                  Row: {
                    "created_at": string,"created_by": string | null,"id": string,"is_active": boolean,"name": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"created_by"?: string | null,"id"?: string,"is_active"?: boolean,"name": string,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"created_by"?: string | null,"id"?: string,"is_active"?: boolean,"name"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"employee_details": {
                  Row: {
                    "employee_no": string,"job_title": string | null,"notes": string | null,"phone": string | null,"updated_at": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "employee_no": string,"job_title"?: string | null,"notes"?: string | null,"phone"?: string | null,"updated_at"?: string,"user_id": string
                  }
                  Update: {
                    "employee_no"?: string,"job_title"?: string | null,"notes"?: string | null,"phone"?: string | null,"updated_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "employee_details_user_id_fkey"
      columns: ["user_id"]
isOneToOne: true
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"fault_reports": {
                  Row: {
                    "created_at": string,"description": string,"id": string,"machine_id": string,"machine_stopped": boolean,"number": number,"rejection_reason": string | null,"reported_by": string,"reporter_department_id": string | null,"resolution_notes": string | null,"resolved_at": string | null,"status": Database["public"]['Enums']["fault_status"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"description": string,"id"?: string,"machine_id": string,"machine_stopped"?: boolean,"number"?: number,"rejection_reason"?: string | null,"reported_by": string,"reporter_department_id"?: string | null,"resolution_notes"?: string | null,"resolved_at"?: string | null,"status"?: Database["public"]['Enums']["fault_status"],"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"description"?: string,"id"?: string,"machine_id"?: string,"machine_stopped"?: boolean,"number"?: number,"rejection_reason"?: string | null,"reported_by"?: string,"reporter_department_id"?: string | null,"resolution_notes"?: string | null,"resolved_at"?: string | null,"status"?: Database["public"]['Enums']["fault_status"],"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "fault_reports_machine_id_fkey"
      columns: ["machine_id"]
isOneToOne: false
      referencedRelation: "machines"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "fault_reports_reported_by_fkey"
      columns: ["reported_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "fault_reports_reporter_department_id_fkey"
      columns: ["reporter_department_id"]
isOneToOne: false
      referencedRelation: "departments"
      referencedColumns: ["id"]
    }
                  ]
                },"machines": {
                  Row: {
                    "code": string,"created_at": string,"created_by": string | null,"department_id": string | null,"id": string,"installed_on": string | null,"is_active": boolean,"manufacturer": string | null,"model": string | null,"name": string,"notes": string | null,"serial_no": string | null,"status": Database["public"]['Enums']["machine_status"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "code": string,"created_at"?: string,"created_by"?: string | null,"department_id"?: string | null,"id"?: string,"installed_on"?: string | null,"is_active"?: boolean,"manufacturer"?: string | null,"model"?: string | null,"name": string,"notes"?: string | null,"serial_no"?: string | null,"status"?: Database["public"]['Enums']["machine_status"],"updated_at"?: string
                  }
                  Update: {
                    "code"?: string,"created_at"?: string,"created_by"?: string | null,"department_id"?: string | null,"id"?: string,"installed_on"?: string | null,"is_active"?: boolean,"manufacturer"?: string | null,"model"?: string | null,"name"?: string,"notes"?: string | null,"serial_no"?: string | null,"status"?: Database["public"]['Enums']["machine_status"],"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "machines_department_id_fkey"
      columns: ["department_id"]
isOneToOne: false
      referencedRelation: "departments"
      referencedColumns: ["id"]
    }
                  ]
                },"notifications": {
                  Row: {
                    "body": string | null,"created_at": string,"id": string,"push_attempts": number,"push_error": string | null,"push_status": Database["public"]['Enums']["push_status"],"read_at": string | null,"title": string,"type": string,"url": string | null,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "body"?: string | null,"created_at"?: string,"id"?: string,"push_attempts"?: number,"push_error"?: string | null,"push_status"?: Database["public"]['Enums']["push_status"],"read_at"?: string | null,"title": string,"type": string,"url"?: string | null,"user_id": string
                  }
                  Update: {
                    "body"?: string | null,"created_at"?: string,"id"?: string,"push_attempts"?: number,"push_error"?: string | null,"push_status"?: Database["public"]['Enums']["push_status"],"read_at"?: string | null,"title"?: string,"type"?: string,"url"?: string | null,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "notifications_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"order_stage_assignees": {
                  Row: {
                    "assigned_at": string,"assigned_by": string | null,"order_stage_id": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "assigned_at"?: string,"assigned_by"?: string | null,"order_stage_id": string,"user_id": string
                  }
                  Update: {
                    "assigned_at"?: string,"assigned_by"?: string | null,"order_stage_id"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "order_stage_assignees_order_stage_id_fkey"
      columns: ["order_stage_id"]
isOneToOne: false
      referencedRelation: "order_stages"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "order_stage_assignees_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"order_stages": {
                  Row: {
                    "closed_at": string | null,"closed_by": string | null,"defect_qty": number,"good_qty": number,"id": string,"order_id": string,"seq": number,"stage_id": string,"status": Database["public"]['Enums']["order_stage_status"],"updated_at": string,"available_qty": number | null,"input_qty": number | null
                  }
                  ComputedFields: "available_qty" | "input_qty"
                  Insert: {
                    "closed_at"?: string | null,"closed_by"?: string | null,"defect_qty"?: number,"good_qty"?: number,"id"?: string,"order_id": string,"seq": number,"stage_id": string,"status"?: Database["public"]['Enums']["order_stage_status"],"updated_at"?: string
                  }
                  Update: {
                    "closed_at"?: string | null,"closed_by"?: string | null,"defect_qty"?: number,"good_qty"?: number,"id"?: string,"order_id"?: string,"seq"?: number,"stage_id"?: string,"status"?: Database["public"]['Enums']["order_stage_status"],"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "order_stages_closed_by_fkey"
      columns: ["closed_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "order_stages_order_id_fkey"
      columns: ["order_id"]
isOneToOne: false
      referencedRelation: "production_orders"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "order_stages_stage_id_fkey"
      columns: ["stage_id"]
isOneToOne: false
      referencedRelation: "stages"
      referencedColumns: ["id"]
    }
                  ]
                },"pm_plans": {
                  Row: {
                    "assignee_team_id": string | null,"assignee_user_id": string | null,"created_at": string,"created_by": string | null,"department_id": string,"id": string,"instructions": string | null,"interval_count": number,"interval_unit": Database["public"]['Enums']["interval_unit"],"is_active": boolean,"last_generated_at": string | null,"lead_days": number,"machine_id": string,"next_due_date": string,"start_date": string,"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "assignee_team_id"?: string | null,"assignee_user_id"?: string | null,"created_at"?: string,"created_by"?: string | null,"department_id": string,"id"?: string,"instructions"?: string | null,"interval_count": number,"interval_unit": Database["public"]['Enums']["interval_unit"],"is_active"?: boolean,"last_generated_at"?: string | null,"lead_days"?: number,"machine_id": string,"next_due_date": string,"start_date": string,"title": string,"updated_at"?: string
                  }
                  Update: {
                    "assignee_team_id"?: string | null,"assignee_user_id"?: string | null,"created_at"?: string,"created_by"?: string | null,"department_id"?: string,"id"?: string,"instructions"?: string | null,"interval_count"?: number,"interval_unit"?: Database["public"]['Enums']["interval_unit"],"is_active"?: boolean,"last_generated_at"?: string | null,"lead_days"?: number,"machine_id"?: string,"next_due_date"?: string,"start_date"?: string,"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "pm_plans_assignee_team_id_fkey"
      columns: ["assignee_team_id"]
isOneToOne: false
      referencedRelation: "teams"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "pm_plans_assignee_user_id_fkey"
      columns: ["assignee_user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "pm_plans_department_id_fkey"
      columns: ["department_id"]
isOneToOne: false
      referencedRelation: "departments"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "pm_plans_machine_id_fkey"
      columns: ["machine_id"]
isOneToOne: false
      referencedRelation: "machines"
      referencedColumns: ["id"]
    }
                  ]
                },"product_route_steps": {
                  Row: {
                    "product_id": string,"seq": number,"stage_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "product_id": string,"seq": number,"stage_id": string
                  }
                  Update: {
                    "product_id"?: string,"seq"?: number,"stage_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "product_route_steps_product_id_fkey"
      columns: ["product_id"]
isOneToOne: false
      referencedRelation: "products"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "product_route_steps_stage_id_fkey"
      columns: ["stage_id"]
isOneToOne: false
      referencedRelation: "stages"
      referencedColumns: ["id"]
    }
                  ]
                },"production_orders": {
                  Row: {
                    "cancel_reason": string | null,"cancelled_at": string | null,"completed_at": string | null,"created_at": string,"created_by": string | null,"department_id": string,"due_date": string | null,"id": string,"notes": string | null,"number": number,"product_id": string,"quantity": number,"status": Database["public"]['Enums']["order_status"],"unit": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "cancel_reason"?: string | null,"cancelled_at"?: string | null,"completed_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"department_id": string,"due_date"?: string | null,"id"?: string,"notes"?: string | null,"number"?: number,"product_id": string,"quantity": number,"status"?: Database["public"]['Enums']["order_status"],"unit": string,"updated_at"?: string
                  }
                  Update: {
                    "cancel_reason"?: string | null,"cancelled_at"?: string | null,"completed_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"department_id"?: string,"due_date"?: string | null,"id"?: string,"notes"?: string | null,"number"?: number,"product_id"?: string,"quantity"?: number,"status"?: Database["public"]['Enums']["order_status"],"unit"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "production_orders_department_id_fkey"
      columns: ["department_id"]
isOneToOne: false
      referencedRelation: "departments"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "production_orders_product_id_fkey"
      columns: ["product_id"]
isOneToOne: false
      referencedRelation: "products"
      referencedColumns: ["id"]
    }
                  ]
                },"products": {
                  Row: {
                    "code": string,"created_at": string,"created_by": string | null,"id": string,"is_active": boolean,"name": string,"notes": string | null,"specs": NonNullable<Json>,"unit": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "code": string,"created_at"?: string,"created_by"?: string | null,"id"?: string,"is_active"?: boolean,"name": string,"notes"?: string | null,"specs"?: NonNullable<Json>,"unit": string,"updated_at"?: string
                  }
                  Update: {
                    "code"?: string,"created_at"?: string,"created_by"?: string | null,"id"?: string,"is_active"?: boolean,"name"?: string,"notes"?: string | null,"specs"?: NonNullable<Json>,"unit"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"profiles": {
                  Row: {
                    "created_at": string,"created_by": string | null,"department_id": string | null,"full_name": string,"id": string,"is_active": boolean,"role": Database["public"]['Enums']["app_role"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"created_by"?: string | null,"department_id"?: string | null,"full_name": string,"id": string,"is_active"?: boolean,"role": Database["public"]['Enums']["app_role"],"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"created_by"?: string | null,"department_id"?: string | null,"full_name"?: string,"id"?: string,"is_active"?: boolean,"role"?: Database["public"]['Enums']["app_role"],"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "profiles_department_id_fkey"
      columns: ["department_id"]
isOneToOne: false
      referencedRelation: "departments"
      referencedColumns: ["id"]
    }
                  ]
                },"push_subscriptions": {
                  Row: {
                    "auth": string,"created_at": string,"endpoint": string,"id": string,"last_success_at": string | null,"p256dh": string,"user_agent": string | null,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "auth": string,"created_at"?: string,"endpoint": string,"id"?: string,"last_success_at"?: string | null,"p256dh": string,"user_agent"?: string | null,"user_id": string
                  }
                  Update: {
                    "auth"?: string,"created_at"?: string,"endpoint"?: string,"id"?: string,"last_success_at"?: string | null,"p256dh"?: string,"user_agent"?: string | null,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "push_subscriptions_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"spec_definitions": {
                  Row: {
                    "created_at": string,"created_by": string | null,"data_type": Database["public"]['Enums']["spec_type"],"id": string,"is_active": boolean,"is_required": boolean,"label": string,"max_value": number | null,"min_value": number | null,"options": (string)[] | null,"sort_order": number,"unit": string | null,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"created_by"?: string | null,"data_type": Database["public"]['Enums']["spec_type"],"id"?: string,"is_active"?: boolean,"is_required"?: boolean,"label": string,"max_value"?: number | null,"min_value"?: number | null,"options"?: (string)[] | null,"sort_order"?: number,"unit"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"created_by"?: string | null,"data_type"?: Database["public"]['Enums']["spec_type"],"id"?: string,"is_active"?: boolean,"is_required"?: boolean,"label"?: string,"max_value"?: number | null,"min_value"?: number | null,"options"?: (string)[] | null,"sort_order"?: number,"unit"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"stage_entries": {
                  Row: {
                    "created_at": string,"defect_qty": number,"defect_type_id": string | null,"good_qty": number,"id": string,"note": string | null,"order_stage_id": string,"recorded_by": string,"void_reason": string | null,"voided_at": string | null,"voided_by": string | null,"worker_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"defect_qty"?: number,"defect_type_id"?: string | null,"good_qty"?: number,"id"?: string,"note"?: string | null,"order_stage_id": string,"recorded_by": string,"void_reason"?: string | null,"voided_at"?: string | null,"voided_by"?: string | null,"worker_id": string
                  }
                  Update: {
                    "created_at"?: string,"defect_qty"?: number,"defect_type_id"?: string | null,"good_qty"?: number,"id"?: string,"note"?: string | null,"order_stage_id"?: string,"recorded_by"?: string,"void_reason"?: string | null,"voided_at"?: string | null,"voided_by"?: string | null,"worker_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "stage_entries_defect_type_id_fkey"
      columns: ["defect_type_id"]
isOneToOne: false
      referencedRelation: "defect_types"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "stage_entries_order_stage_id_fkey"
      columns: ["order_stage_id"]
isOneToOne: false
      referencedRelation: "order_stages"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "stage_entries_recorded_by_fkey"
      columns: ["recorded_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "stage_entries_voided_by_fkey"
      columns: ["voided_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "stage_entries_worker_id_fkey"
      columns: ["worker_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"stages": {
                  Row: {
                    "created_at": string,"created_by": string | null,"id": string,"is_active": boolean,"name": string,"sort_order": number,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"created_by"?: string | null,"id"?: string,"is_active"?: boolean,"name": string,"sort_order"?: number,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"created_by"?: string | null,"id"?: string,"is_active"?: boolean,"name"?: string,"sort_order"?: number,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"task_assignees": {
                  Row: {
                    "acknowledged_at": string | null,"created_at": string,"seen_at": string | null,"task_id": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "acknowledged_at"?: string | null,"created_at"?: string,"seen_at"?: string | null,"task_id": string,"user_id": string
                  }
                  Update: {
                    "acknowledged_at"?: string | null,"created_at"?: string,"seen_at"?: string | null,"task_id"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "task_assignees_task_id_fkey"
      columns: ["task_id"]
isOneToOne: false
      referencedRelation: "tasks"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "task_assignees_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"task_comments": {
                  Row: {
                    "author_id": string,"body": string,"created_at": string,"id": string,"task_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "author_id": string,"body": string,"created_at"?: string,"id"?: string,"task_id": string
                  }
                  Update: {
                    "author_id"?: string,"body"?: string,"created_at"?: string,"id"?: string,"task_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "task_comments_author_id_fkey"
      columns: ["author_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "task_comments_task_id_fkey"
      columns: ["task_id"]
isOneToOne: false
      referencedRelation: "tasks"
      referencedColumns: ["id"]
    }
                  ]
                },"task_events": {
                  Row: {
                    "actor_id": string | null,"created_at": string,"event": string,"from_status": Database["public"]['Enums']["task_status"] | null,"id": number,"note": string | null,"task_id": string,"to_status": Database["public"]['Enums']["task_status"] | null
                  }
                  ComputedFields: never
                  Insert: {
                    "actor_id"?: string | null,"created_at"?: string,"event": string,"from_status"?: Database["public"]['Enums']["task_status"] | null,"id"?: never,"note"?: string | null,"task_id": string,"to_status"?: Database["public"]['Enums']["task_status"] | null
                  }
                  Update: {
                    "actor_id"?: string | null,"created_at"?: string,"event"?: string,"from_status"?: Database["public"]['Enums']["task_status"] | null,"id"?: never,"note"?: string | null,"task_id"?: string,"to_status"?: Database["public"]['Enums']["task_status"] | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "task_events_actor_id_fkey"
      columns: ["actor_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "task_events_task_id_fkey"
      columns: ["task_id"]
isOneToOne: false
      referencedRelation: "tasks"
      referencedColumns: ["id"]
    }
                  ]
                },"task_points": {
                  Row: {
                    "awarded_by": string,"created_at": string,"id": string,"note": string | null,"points": number,"task_id": string,"user_id": string,"void_reason": string | null,"voided_at": string | null,"voided_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "awarded_by": string,"created_at"?: string,"id"?: string,"note"?: string | null,"points": number,"task_id": string,"user_id": string,"void_reason"?: string | null,"voided_at"?: string | null,"voided_by"?: string | null
                  }
                  Update: {
                    "awarded_by"?: string,"created_at"?: string,"id"?: string,"note"?: string | null,"points"?: number,"task_id"?: string,"user_id"?: string,"void_reason"?: string | null,"voided_at"?: string | null,"voided_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "task_points_awarded_by_fkey"
      columns: ["awarded_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "task_points_task_id_fkey"
      columns: ["task_id"]
isOneToOne: false
      referencedRelation: "tasks"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "task_points_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "task_points_voided_by_fkey"
      columns: ["voided_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"task_reminders": {
                  Row: {
                    "created_at": string,"created_by": string | null,"id": string,"remind_at": string,"sent_at": string | null,"task_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"created_by"?: string | null,"id"?: string,"remind_at": string,"sent_at"?: string | null,"task_id": string
                  }
                  Update: {
                    "created_at"?: string,"created_by"?: string | null,"id"?: string,"remind_at"?: string,"sent_at"?: string | null,"task_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "task_reminders_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "task_reminders_task_id_fkey"
      columns: ["task_id"]
isOneToOne: false
      referencedRelation: "tasks"
      referencedColumns: ["id"]
    }
                  ]
                },"tasks": {
                  Row: {
                    "approved_by": string | null,"assigned_team_id": string | null,"cancel_reason": string | null,"cancelled_at": string | null,"completed_at": string | null,"created_at": string,"created_by": string | null,"department_id": string,"description": string | null,"due_at": string | null,"fault_report_id": string | null,"id": string,"kind": Database["public"]['Enums']["task_kind"],"number": number,"pm_due_date": string | null,"pm_plan_id": string | null,"status": Database["public"]['Enums']["task_status"],"submitted_at": string | null,"title": string,"updated_at": string,"is_overdue": boolean | null
                  }
                  ComputedFields: "is_overdue"
                  Insert: {
                    "approved_by"?: string | null,"assigned_team_id"?: string | null,"cancel_reason"?: string | null,"cancelled_at"?: string | null,"completed_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"department_id": string,"description"?: string | null,"due_at"?: string | null,"fault_report_id"?: string | null,"id"?: string,"kind"?: Database["public"]['Enums']["task_kind"],"number"?: number,"pm_due_date"?: string | null,"pm_plan_id"?: string | null,"status"?: Database["public"]['Enums']["task_status"],"submitted_at"?: string | null,"title": string,"updated_at"?: string
                  }
                  Update: {
                    "approved_by"?: string | null,"assigned_team_id"?: string | null,"cancel_reason"?: string | null,"cancelled_at"?: string | null,"completed_at"?: string | null,"created_at"?: string,"created_by"?: string | null,"department_id"?: string,"description"?: string | null,"due_at"?: string | null,"fault_report_id"?: string | null,"id"?: string,"kind"?: Database["public"]['Enums']["task_kind"],"number"?: number,"pm_due_date"?: string | null,"pm_plan_id"?: string | null,"status"?: Database["public"]['Enums']["task_status"],"submitted_at"?: string | null,"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "tasks_approved_by_fkey"
      columns: ["approved_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "tasks_assigned_team_id_fkey"
      columns: ["assigned_team_id"]
isOneToOne: false
      referencedRelation: "teams"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "tasks_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "tasks_department_id_fkey"
      columns: ["department_id"]
isOneToOne: false
      referencedRelation: "departments"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "tasks_fault_report_id_fkey"
      columns: ["fault_report_id"]
isOneToOne: false
      referencedRelation: "fault_reports"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "tasks_pm_plan_id_fkey"
      columns: ["pm_plan_id"]
isOneToOne: false
      referencedRelation: "pm_plans"
      referencedColumns: ["id"]
    }
                  ]
                },"team_members": {
                  Row: {
                    "created_at": string,"team_id": string,"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"team_id": string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"team_id"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "team_members_team_id_fkey"
      columns: ["team_id"]
isOneToOne: false
      referencedRelation: "teams"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "team_members_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"teams": {
                  Row: {
                    "created_at": string,"created_by": string | null,"department_id": string,"id": string,"is_active": boolean,"name": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"created_by"?: string | null,"department_id": string,"id"?: string,"is_active"?: boolean,"name": string,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"created_by"?: string | null,"department_id"?: string,"id"?: string,"is_active"?: boolean,"name"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "teams_department_id_fkey"
      columns: ["department_id"]
isOneToOne: false
      referencedRelation: "departments"
      referencedColumns: ["id"]
    }
                  ]
                },"user_permissions": {
                  Row: {
                    "granted_at": string,"granted_by": string | null,"permission": Database["public"]['Enums']["app_permission"],"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "granted_at"?: string,"granted_by"?: string | null,"permission": Database["public"]['Enums']["app_permission"],"user_id": string
                  }
                  Update: {
                    "granted_at"?: string,"granted_by"?: string | null,"permission"?: Database["public"]['Enums']["app_permission"],"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "user_permissions_granted_by_fkey"
      columns: ["granted_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "user_permissions_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"violation_types": {
                  Row: {
                    "created_at": string,"description": string | null,"id": string,"is_active": boolean,"name": string,"points": number,"severity": Database["public"]['Enums']["violation_severity"],"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"description"?: string | null,"id"?: string,"is_active"?: boolean,"name": string,"points"?: number,"severity"?: Database["public"]['Enums']["violation_severity"],"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"description"?: string | null,"id"?: string,"is_active"?: boolean,"name"?: string,"points"?: number,"severity"?: Database["public"]['Enums']["violation_severity"],"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"violations": {
                  Row: {
                    "created_at": string,"decided_at": string | null,"decided_by": string | null,"decision_note": string | null,"description": string,"employee_department_id": string | null,"employee_id": string,"id": string,"location": string | null,"number": number,"objection": string | null,"occurred_at": string,"points": number,"recorded_by": string,"responded_at": string | null,"severity": Database["public"]['Enums']["violation_severity"],"status": Database["public"]['Enums']["violation_status"],"type_id": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"decided_at"?: string | null,"decided_by"?: string | null,"decision_note"?: string | null,"description": string,"employee_department_id"?: string | null,"employee_id": string,"id"?: string,"location"?: string | null,"number"?: number,"objection"?: string | null,"occurred_at": string,"points": number,"recorded_by": string,"responded_at"?: string | null,"severity": Database["public"]['Enums']["violation_severity"],"status"?: Database["public"]['Enums']["violation_status"],"type_id": string,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"decided_at"?: string | null,"decided_by"?: string | null,"decision_note"?: string | null,"description"?: string,"employee_department_id"?: string | null,"employee_id"?: string,"id"?: string,"location"?: string | null,"number"?: number,"objection"?: string | null,"occurred_at"?: string,"points"?: number,"recorded_by"?: string,"responded_at"?: string | null,"severity"?: Database["public"]['Enums']["violation_severity"],"status"?: Database["public"]['Enums']["violation_status"],"type_id"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "violations_decided_by_fkey"
      columns: ["decided_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "violations_employee_department_id_fkey"
      columns: ["employee_department_id"]
isOneToOne: false
      referencedRelation: "departments"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "violations_employee_id_fkey"
      columns: ["employee_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "violations_recorded_by_fkey"
      columns: ["recorded_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "violations_type_id_fkey"
      columns: ["type_id"]
isOneToOne: false
      referencedRelation: "violation_types"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "accept_violation":
{ Args: { "p_id": string }; Returns: undefined
                           },
"acknowledge_task":
{ Args: { "p_task_id": string }; Returns: undefined
                           },
"add_task_comment":
{ Args: { "p_body": string,"p_task_id": string }; Returns: string
                           },
"add_task_reminder":
{ Args: { "p_remind_at": string,"p_task_id": string }; Returns: string
                           },
"approve_task":
{ Args: { "p_task_id": string }; Returns: undefined
                           },
"assign_fault_repair":
{ Args: { "p_assignee_ids"?: (string)[],"p_description"?: string,"p_due_at"?: string,"p_fault_id": string,"p_team_id"?: string,"p_title"?: string }; Returns: string
                           },
"assign_stage_workers":
{ Args: { "p_order_stage_id": string,"p_user_ids": (string)[] }; Returns: undefined
                           },
"audit_chain_head":
{ Args: Record<PropertyKey, never>; Returns: {
              "last_hash": string,"last_id": number
            }[]
                           },
"audit_chain_status":
{ Args: Record<PropertyKey, never>; Returns: {
              "checked_at": string,"checked_rows": number,"first_bad_id": number,"ok": boolean,"problem": string
            }[]
                           },
"audit_chain_verify":
{ Args: Record<PropertyKey, never>; Returns: {
              "checked_rows": number,"first_bad_id": number,"last_hash": string,"last_id": number,"ok": boolean,"problem": string
            }[]
                           },
"audit_tables":
{ Args: Record<PropertyKey, never>; Returns: {
              "entries": number,"table_name": string
            }[]
                           },
"authorize_password_reset":
{ Args: { "p_user_id": string }; Returns: undefined
                           },
"available_qty":
{ Args: { "s": Omit<Database["public"]['Tables']["order_stages"]['Row'], Database["public"]['Tables']["order_stages"]['ComputedFields']> }; Returns: number
                           },
"award_task_points":
{ Args: { "p_note"?: string,"p_points": (number)[],"p_task_id": string,"p_user_ids": (string)[] }; Returns: number
                           },
"bootstrap_general_manager":
{ Args: { "p_employee_no": string,"p_full_name": string,"p_user_id": string }; Returns: undefined
                           },
"can_manage_account":
{ Args: { "p_department_id": string,"p_role": Database["public"]['Enums']["app_role"] }; Returns: boolean
                           },
"cancel_production_order":
{ Args: { "p_order_id": string,"p_reason": string }; Returns: undefined
                           },
"cancel_task":
{ Args: { "p_reason": string,"p_task_id": string }; Returns: undefined
                           },
"cancel_violation":
{ Args: { "p_id": string,"p_reason": string }; Returns: undefined
                           },
"claim_push_batch":
{ Args: { "p_ids": (string)[] }; Returns: {
              "body": string,"id": string,"title": string,"url": string,"user_id": string
            }[]
                           },
"close_order_stage":
{ Args: { "p_order_stage_id": string }; Returns: undefined
                           },
"configure_push_dispatch":
{ Args: { "p_secret": string,"p_url": string,"p_vercel_bypass"?: string }; Returns: undefined
                           },
"create_pm_plan":
{ Args: { "p_assignee_user_id"?: string,"p_instructions": string,"p_interval_count": number,"p_interval_unit": Database["public"]['Enums']["interval_unit"],"p_lead_days"?: number,"p_machine_id": string,"p_start_date": string,"p_team_id"?: string,"p_title": string }; Returns: string
                           },
"create_production_order":
{ Args: { "p_department_id"?: string,"p_due_date"?: string,"p_notes"?: string,"p_product_id": string,"p_quantity": number }; Returns: string
                           },
"create_task":
{ Args: { "p_assignee_ids"?: (string)[],"p_department_id"?: string,"p_description"?: string,"p_due_at"?: string,"p_team_id"?: string,"p_title": string }; Returns: string
                           },
"create_user_profile":
{ Args: { "p_department_id": string,"p_employee_no": string,"p_full_name": string,"p_job_title"?: string,"p_phone"?: string,"p_role": Database["public"]['Enums']["app_role"],"p_user_id": string }; Returns: undefined
                           },
"decide_violation_objection":
{ Args: { "p_id": string,"p_note": string,"p_uphold": boolean }; Returns: undefined
                           },
"delete_task_reminder":
{ Args: { "p_reminder_id": string }; Returns: undefined
                           },
"environment_marker":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"input_qty":
{ Args: { "s": Omit<Database["public"]['Tables']["order_stages"]['Row'], Database["public"]['Tables']["order_stages"]['ComputedFields']> }; Returns: number
                           },
"is_overdue":
{ Args: { "t": Omit<Database["public"]['Tables']["tasks"]['Row'], Database["public"]['Tables']["tasks"]['ComputedFields']> }; Returns: boolean
                           },
"list_audit_log":
{ Args: { "p_action"?: string,"p_actor_id"?: string,"p_before_id"?: number,"p_from"?: string,"p_limit"?: number,"p_record_id"?: string,"p_table"?: string,"p_to"?: string }; Returns: {
              "action": string,"actor_id": string,"actor_name": string,"changed_fields": (string)[],"id": number,"new_data": Json,"occurred_at": string,"old_data": Json,"record_id": string,"table_name": string
            }[]
                           },
"maintenance_department":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"mark_all_notifications_read":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"mark_attachment_deleted":
{ Args: { "p_attachment_id": string }; Returns: string
                           },
"mark_local_environment":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"mark_task_seen":
{ Args: { "p_task_id": string }; Returns: undefined
                           },
"object_violation":
{ Args: { "p_id": string,"p_reason": string }; Returns: undefined
                           },
"order_code":
{ Args: { "p_number": number }; Returns: string
                           },
"pm_next_occurrence":
{ Args: { "p_count": number,"p_on_or_after": string,"p_start": string,"p_unit": Database["public"]['Enums']["interval_unit"] }; Returns: string
                           },
"reassign_task":
{ Args: { "p_assignee_ids"?: (string)[],"p_task_id": string,"p_team_id"?: string }; Returns: undefined
                           },
"record_backup_run":
{ Args: { "p_audit_last_hash"?: string,"p_audit_last_id"?: number,"p_database_bytes"?: number,"p_error"?: string,"p_location"?: string,"p_run_url"?: string,"p_started_at": string,"p_status": Database["public"]['Enums']["backup_status"],"p_storage_bytes"?: number,"p_storage_files"?: number }; Returns: string
                           },
"record_push_failure":
{ Args: { "p_error": string,"p_id": string }; Returns: undefined
                           },
"record_stage_entry":
{ Args: { "p_defect_qty"?: number,"p_defect_type_id"?: string,"p_good_qty": number,"p_note"?: string,"p_order_stage_id": string,"p_worker_id"?: string }; Returns: string
                           },
"record_violation":
{ Args: { "p_description": string,"p_employee_id": string,"p_location"?: string,"p_occurred_at"?: string,"p_type_id": string }; Returns: string
                           },
"register_fault_attachment":
{ Args: { "p_fault_id": string,"p_mime_type": string,"p_path": string,"p_size_bytes": number }; Returns: string
                           },
"register_push_subscription":
{ Args: { "p_auth": string,"p_endpoint": string,"p_p256dh": string,"p_user_agent"?: string }; Returns: undefined
                           },
"register_task_attachment":
{ Args: { "p_comment_id"?: string,"p_mime_type": string,"p_path": string,"p_size_bytes": number,"p_task_id": string }; Returns: string
                           },
"reject_fault":
{ Args: { "p_fault_id": string,"p_reason": string }; Returns: undefined
                           },
"report_defects_by_type":
{ Args: { "p_from": string,"p_to": string }; Returns: {
              "defect_qty": number,"defect_type_id": string,"entries": number,"name": string,"stage_name": string
            }[]
                           },
"report_fault":
{ Args: { "p_description": string,"p_machine_id": string,"p_machine_stopped"?: boolean }; Returns: string
                           },
"report_faults_by_machine":
{ Args: { "p_from": string,"p_to": string }; Returns: {
              "avg_repair_hours": number,"code": string,"downtime_hours": number,"faults": number,"machine_id": string,"name": string,"stopped": number
            }[]
                           },
"report_maintenance_summary":
{ Args: { "p_from": string,"p_to": string }; Returns: {
              "avg_repair_hours": number,"avg_response_hours": number,"downtime_hours": number,"open_now": number,"rejected": number,"reported": number,"resolved": number
            }[]
                           },
"report_pm_compliance":
{ Args: { "p_from": string,"p_to": string }; Returns: {
              "cancelled": number,"due": number,"late": number,"missed": number,"on_time": number
            }[]
                           },
"report_points_by_person":
{ Args: { "p_department_id"?: string,"p_from": string,"p_to": string }; Returns: {
              "awarded": number,"deducted": number,"department_name": string,"full_name": string,"points": number,"tasks": number,"user_id": string,"violations": number
            }[]
                           },
"report_production_by_product":
{ Args: { "p_from": string,"p_to": string }; Returns: {
              "code": string,"defect_qty": number,"finished_qty": number,"name": string,"product_id": string,"unit": string
            }[]
                           },
"report_production_by_stage":
{ Args: { "p_from": string,"p_to": string }; Returns: {
              "defect_qty": number,"good_qty": number,"stage_id": string,"stage_name": string,"waiting_qty": number
            }[]
                           },
"report_production_by_worker":
{ Args: { "p_from": string,"p_to": string }; Returns: {
              "defect_qty": number,"entries": number,"full_name": string,"good_qty": number,"worker_id": string
            }[]
                           },
"report_production_summary":
{ Args: { "p_from": string,"p_to": string }; Returns: {
              "defect_qty": number,"good_qty": number,"orders_completed": number,"orders_late": number,"orders_running": number
            }[]
                           },
"report_task_summary":
{ Args: { "p_department_id"?: string,"p_from": string,"p_to": string }; Returns: {
              "avg_completion_hours": number,"cancelled": number,"completed": number,"completed_on_time": number,"open": number,"overdue": number,"pending_approval": number,"returned": number,"total": number
            }[]
                           },
"report_tasks_by_department":
{ Args: { "p_from": string,"p_to": string }; Returns: {
              "avg_completion_hours": number,"completed": number,"completed_on_time": number,"department_id": string,"department_name": string,"overdue": number,"total": number
            }[]
                           },
"report_tasks_by_person":
{ Args: { "p_department_id"?: string,"p_from": string,"p_to": string }; Returns: {
              "assigned": number,"completed": number,"completed_on_time": number,"department_name": string,"full_name": string,"overdue": number,"returned": number,"user_id": string
            }[]
                           },
"report_tasks_by_team":
{ Args: { "p_department_id"?: string,"p_from": string,"p_to": string }; Returns: {
              "completed": number,"completed_on_time": number,"department_name": string,"overdue": number,"team_id": string,"team_name": string,"total": number
            }[]
                           },
"return_task":
{ Args: { "p_reason": string,"p_task_id": string }; Returns: undefined
                           },
"run_audit_chain_check":
{ Args: Record<PropertyKey, never>; Returns: {
              "checked_at": string,"checked_rows": number,"first_bad_id": number,"ok": boolean,"problem": string
            }[]
                           },
"run_pm_generation_now":
{ Args: Record<PropertyKey, never>; Returns: number
                           },
"send_test_notification":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"set_pm_plan_active":
{ Args: { "p_active": boolean,"p_plan_id": string }; Returns: undefined
                           },
"set_product_route":
{ Args: { "p_product_id": string,"p_stage_ids": (string)[] }; Returns: undefined
                           },
"set_user_active":
{ Args: { "p_active": boolean,"p_user_id": string }; Returns: undefined
                           },
"set_user_permission":
{ Args: { "p_granted": boolean,"p_permission": Database["public"]['Enums']["app_permission"],"p_user_id": string }; Returns: undefined
                           },
"set_user_role":
{ Args: { "p_department_id"?: string,"p_role": Database["public"]['Enums']["app_role"],"p_user_id": string }; Returns: undefined
                           },
"start_task":
{ Args: { "p_task_id": string }; Returns: undefined
                           },
"submit_task":
{ Args: { "p_note"?: string,"p_task_id": string }; Returns: undefined
                           },
"update_pm_plan":
{ Args: { "p_assignee_user_id"?: string,"p_instructions": string,"p_interval_count": number,"p_interval_unit": Database["public"]['Enums']["interval_unit"],"p_lead_days"?: number,"p_plan_id": string,"p_start_date": string,"p_team_id"?: string,"p_title": string }; Returns: undefined
                           },
"update_production_order":
{ Args: { "p_due_date"?: string,"p_notes"?: string,"p_order_id": string,"p_quantity": number }; Returns: undefined
                           },
"update_task":
{ Args: { "p_description"?: string,"p_due_at"?: string,"p_task_id": string,"p_title": string }; Returns: undefined
                           },
"update_user_profile":
{ Args: { "p_department_id": string,"p_employee_no": string,"p_full_name": string,"p_job_title"?: string,"p_notes"?: string,"p_phone"?: string,"p_role": Database["public"]['Enums']["app_role"],"p_user_id": string }; Returns: undefined
                           },
"violation_code":
{ Args: { "p_number": number }; Returns: string
                           },
"void_stage_entry":
{ Args: { "p_entry_id": string,"p_reason": string }; Returns: undefined
                           },
"void_task_points":
{ Args: { "p_id": string,"p_reason": string }; Returns: undefined
                           }
          }
          Enums: {
            "app_permission": "users"|"roles"|"departments"|"settings"|"teams"|"tasks"|"maintenance"|"repairs"|"production"|"safety"|"record_violations"|"reports"|"audit","app_role": "developer"|"general_manager"|"maintenance_manager"|"production_manager"|"hse_manager"|"hse_supervisor"|"employee","backup_status": "succeeded"|"failed","fault_status": "open"|"assigned"|"resolved"|"rejected","interval_unit": "day"|"week"|"month","machine_status": "operational"|"down"|"under_maintenance"|"retired","order_stage_status": "pending"|"active"|"closed","order_status": "open"|"in_progress"|"completed"|"cancelled","push_status": "pending"|"sent"|"failed"|"skipped","spec_type": "text"|"number"|"select"|"boolean","task_kind": "general"|"repair"|"preventive","task_status": "new"|"received"|"in_progress"|"pending_approval"|"completed"|"needs_follow_up"|"cancelled","violation_severity": "low"|"medium"|"high"|"critical","violation_status": "pending"|"accepted"|"objected"|"confirmed"|"cancelled"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "public": {
          Enums: {
            "app_permission": ["users", "roles", "departments", "settings", "teams", "tasks", "maintenance", "repairs", "production", "safety", "record_violations", "reports", "audit"],"app_role": ["developer", "general_manager", "maintenance_manager", "production_manager", "hse_manager", "hse_supervisor", "employee"],"backup_status": ["succeeded", "failed"],"fault_status": ["open", "assigned", "resolved", "rejected"],"interval_unit": ["day", "week", "month"],"machine_status": ["operational", "down", "under_maintenance", "retired"],"order_stage_status": ["pending", "active", "closed"],"order_status": ["open", "in_progress", "completed", "cancelled"],"push_status": ["pending", "sent", "failed", "skipped"],"spec_type": ["text", "number", "select", "boolean"],"task_kind": ["general", "repair", "preventive"],"task_status": ["new", "received", "in_progress", "pending_approval", "completed", "needs_follow_up", "cancelled"],"violation_severity": ["low", "medium", "high", "critical"],"violation_status": ["pending", "accepted", "objected", "confirmed", "cancelled"]
          }
        }
} as const
