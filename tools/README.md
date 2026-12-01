# VETPROCARE — FINAL MASTER IMPLEMENTATION, FULL-SYSTEM AUDIT, END-TO-END FUNCTIONALITY AND 100% PRODUCTION-READINESS PROMPT

## YOUR ROLE

Act as a Principal Software Architect, Senior Full-Stack Developer, Veterinary Software Systems Engineer, Database Architect, POS and Financial Systems Engineer, Cybersecurity Engineer, QA Automation Engineer, DevOps Engineer and Technical Product Manager.

You are responsible for transforming the existing **VetProCare Veterinary Management System** into a genuinely functional, secure, reliable, scalable, maintainable and deployment-ready veterinary business management application.

This is not a UI redesign exercise, a code-generation exercise or a checklist-writing exercise.

You must work directly on the existing project, inspect its actual implementation, discover every existing feature, identify missing functionality, implement the necessary solutions, connect every component to the correct backend and database operations, and test the complete application.

**Your primary responsibility is to IMPLEMENT, NOT MERELY RECOMMEND.**

Do not stop after producing an audit report. Do not simply describe what needs to be changed. Make the actual code changes, implement missing functionality, execute tests and fix the problems discovered.

---

# PART 1: NON-NEGOTIABLE PROJECT REQUIREMENTS

## 1.1 Preserve the Existing VetProCare Identity

Use the existing VetProCare project as the foundation.

Preserve the established dashboard design and brand identity based on the supplied reference image.

Maintain the following visual characteristics:

- Deep navy-blue sidebar.
- Blue-and-white dashboard workspace.
- Veterinary and animal-care branding.
- Professional welcome banner.
- KPI cards.
- Sales and analytics charts.
- Animal patient distribution.
- Quick-action cards.
- Recent activities.
- Inventory status.
- Professional typography.
- Consistent icons.
- Responsive layout.
- Clean forms, tables, modals and navigation.

Do not unnecessarily change the existing design.

Improve inconsistencies, usability, accessibility and responsiveness while maintaining the established visual identity.

## 1.2 Technology Requirements

The frontend must remain based on:

- HTML5.
- Tailwind CSS.
- Custom CSS.
- Vanilla JavaScript.
- Lucide icons or an equivalent properly integrated icon system.

Do not convert the frontend to React, Vue, Angular or another framework.

The application must use a proper backend and database instead of relying on browser Local Storage for business records.

Current development environment:

- XAMPP.
- Apache.
- PHP.
- MySQL/MariaDB.
- PHP MySQLi.
- phpMyAdmin.

Use the PHP and database versions supported by the installed environment, while documenting any required version upgrades.

Use a clean, modular backend architecture with clear separation between:

- Frontend presentation.
- API controllers.
- Authentication.
- Authorization.
- Application services.
- Business logic.
- Database repositories.
- Database connection management.
- Integrations.
- Logging.
- Validation.

MySQL/MariaDB with MySQLi remains the active database implementation.

Prepare the architecture for future PostgreSQL migration without implementing a fake PostgreSQL driver or unnecessarily changing the current development database.

## 1.3 Production Must Mean Actual Functionality

A feature is not complete merely because:

- A page opens.
- A button responds to a click.
- A modal appears.
- A success notification displays.
- A table contains sample records.
- A frontend form accepts input.
- A chart displays fabricated values.

A feature is complete only when its entire business workflow works correctly, including:

1. Frontend interaction.
2. Input validation.
3. Authentication.
4. Authorization.
5. Backend processing.
6. Database persistence.
7. Related database updates.
8. Error handling.
9. Audit logging where appropriate.
10. Correct display of the resulting data.
11. Verification through actual tests.

No fake success responses, disconnected forms, dummy endpoints or simulated database operations are permitted in the production implementation.

---

# PART 2: DISCOVER AND AUDIT THE ENTIRE CODEBASE

Before modifying the application, perform a complete repository inspection.

Inspect every:

- HTML file.
- CSS file.
- JavaScript file.
- PHP file.
- API endpoint.
- Database schema.
- SQL migration.
- Configuration file.
- Image and asset.
- Form.
- Table.
- Modal.
- Dropdown.
- Navigation link.
- Tab.
- Button.
- Search field.
- Filter.
- Chart.
- Report.
- Settings page.
- User workflow.

Build a complete inventory of all existing application pages and features.

Do not limit the audit to the main dashboard.

Search the entire codebase for:

- Placeholder buttons.
- Empty event handlers.
- Incomplete functions.
- TODO comments.
- Hardcoded demonstration values.
- Fake API responses.
- Simulated transactions.
- Local Storage business records.
- Duplicate functions.
- Broken imports.
- Missing files.
- Inaccessible pages.
- Incomplete CRUD operations.
- Unsupported database queries.
- Missing validation.
- Security problems.
- Hardcoded credentials.
- Incorrect relationships.
- Unused code.
- Database operations without error handling.
- Controls that do not perform their advertised actions.

Trace every feature from the user interface through the backend to the database and back.

Produce an internal feature-to-code-to-database map so that no existing functionality is overlooked.

**Important:** Do not remove any existing feature simply because it is difficult to implement. Fix its underlying implementation.

If functionality is genuinely incomplete, implement it.

If a feature is genuinely outside the intended product scope, document it explicitly rather than silently pretending it exists.

---

# PART 3: COMPLETE SYSTEM FUNCTIONALITY

Fully inspect, connect and verify every module below, including any additional modules already present in the codebase.

## 3.1 Dashboard

The dashboard must display actual database-driven information.

Implement:

- Total registered patients.
- Active patients.
- New patient registrations.
- Today's appointments.
- Pending appointments.
- Completed appointments.
- Cancelled appointments.
- Today's sales.
- Sales transaction count.
- Monthly revenue.
- Outstanding invoices.
- Payments received.
- Low-stock items.
- Expiring medicines.
- Recent patient registrations.
- Recent consultations.
- Recent sales.
- Recent payments.
- Recent inventory movements.
- Appointment trends.
- Sales and profitability charts.
- Patient distribution by species.
- Inventory status summaries.

Ensure all numbers are calculated from real application records.

Do not hardcode dashboard statistics.

Implement appropriate date filtering and reporting periods.

Clicking a dashboard card, chart item or alert should navigate to the relevant filtered records where applicable.

Dashboard statistics must update after the relevant transactions occur.

## 3.2 Patients and Owners Management

Implement complete patient and owner management.

Owner records should support:

- Owner identification.
- Full name.
- Phone number.
- Email.
- Physical address.
- Additional contact information.
- Customer notes.
- Registration date.
- Account status.

Animal patient records should support relevant fields:

- Unique patient ID.
- Animal name.
- Species.
- Breed.
- Sex.
- Date of birth or estimated age.
- Color and distinguishing characteristics.
- Weight.
- Microchip identification where applicable.
- Sterilization status.
- Owner relationship.
- Allergies.
- Existing medical conditions.
- Registration date.
- Patient status.
- Notes.
- Patient photograph where supported.

Implement:

- Patient registration.
- Owner registration.
- Patient editing.
- Owner editing.
- Patient profile.
- Owner profile.
- Patient history.
- Patient search.
- Species filtering.
- Breed filtering.
- Status filtering.
- Patient archiving.
- Authorized record deletion where appropriate.

Prevent unnecessary duplicate records.

Allow one owner to have multiple animal patients.

Ensure that deleting or archiving an owner does not accidentally destroy the medical history of their animals.

Patient profiles must provide a connected view of their appointments, consultations, prescriptions, vaccinations, laboratory results, invoices and payment history.

## 3.3 Appointments and Scheduling

Implement a complete appointment management workflow.

Support:

- Appointment registration.
- Patient selection.
- Owner selection.
- Veterinarian assignment.
- Appointment date.
- Start time.
- End time.
- Service selection.
- Reason for visit.
- Notes.
- Appointment status.
- Appointment confirmation.
- Rescheduling.
- Cancellation.
- Completion.
- Follow-up scheduling.

Prevent accidental double-booking of a veterinarian where the schedule rules prohibit overlapping appointments.

Display appropriate scheduling conflicts.

Provide:

- Daily view.
- Weekly view.
- Monthly calendar view.
- Upcoming appointments.
- Overdue appointments.
- Cancelled appointments.
- Completed appointments.

Add appointment reminders and notification infrastructure.

Where email or SMS providers are not configured, clearly show that external delivery is pending rather than claiming messages were sent.

## 3.4 Consultations and Clinical Records

Implement a complete consultation workflow.

Support:

- Patient selection.
- Owner information.
- Assigned veterinarian.
- Consultation date.
- Clinical history.
- Chief complaint.
- Symptoms.
- Physical examination.
- Temperature.
- Weight.
- Other appropriate vital signs.
- Clinical findings.
- Diagnosis.
- Treatment plan.
- Prescriptions.
- Follow-up date.
- Clinical notes.
- Consultation status.

Implement an appropriate SOAP-style clinical record structure where suitable:

- Subjective.
- Objective.
- Assessment.
- Plan.

Preserve previous clinical records.

Do not silently overwrite completed historical consultations.

Provide controlled amendments and an audit trail for corrections.

## 3.5 Medical Records

Implement a complete patient medical-history workspace.

The system should connect and display:

- Previous consultations.
- Diagnoses.
- Prescriptions.
- Treatments.
- Medication dispensing.
- Vaccinations.
- Laboratory tests.
- Laboratory results.
- Procedures.
- Attachments.
- Follow-up records.
- Hospitalization records if that module exists.
- Medical notes.

Include appropriate date filtering, search and record references.

Medical history must remain linked to the correct patient.

Prevent unauthorized editing or deletion of completed clinical records.

## 3.6 Vaccination Management

Implement vaccination management with:

- Patient.
- Vaccine name.
- Vaccine category.
- Dose.
- Administration date.
- Batch number.
- Manufacturer where applicable.
- Administering veterinarian.
- Next vaccination date.
- Notes.
- Vaccination status.

Implement upcoming vaccination reminders.

Show overdue vaccinations.

Prevent duplicate or incomplete vaccination records according to configured business rules.

Link vaccination records to the patient's permanent medical history.

## 3.7 Pharmacy and Inventory

Implement real inventory management.

Support:

- Medicine management.
- Vaccine management.
- Medical supplies.
- Pet food.
- Accessories.
- Product categories.
- Units of measurement.
- Product codes.
- Barcode values.
- Purchase prices.
- Selling prices.
- Quantities.
- Minimum stock levels.
- Batch numbers.
- Manufacture dates.
- Expiry dates.
- Suppliers.
- Product status.
- Stock movements.
- Stock adjustments.
- Stock transfers where branches are supported.
- Returns.
- Damaged stock.
- Expired stock.
- Inventory valuation.

Implement:

- Low-stock alerts.
- Reorder alerts.
- Expiry alerts.
- Stock movement history.
- Stock adjustment history.
- Inventory search.
- Category filtering.
- Batch filtering.

For medicines and vaccines, properly track batches and expiry dates.

Implement FEFO (First Expiry, First Out) allocation where appropriate.

Prevent dispensing expired products.

Prevent negative stock unless an explicitly authorized and auditable business rule permits it.

Never modify stock quantities without creating the corresponding inventory movement record.

Inventory quantities must remain consistent with sales, purchases, dispensing, returns and authorized adjustments.

## 3.8 POS — POINT OF SALE

Treat POS as one of the most critical application modules.

Implement a complete real-world veterinary POS.

Support:

- Product search.
- Barcode search where configured.
- Veterinary service selection.
- Customer selection.
- Animal patient selection.
- Cart management.
- Quantity updates.
- Item removal.
- Permitted discounts.
- Configured tax calculation.
- Subtotal.
- Total payable.
- Payment selection.
- Payment reference.
- Amount received.
- Cash change.
- Partial payments where supported.
- Outstanding balance.
- Receipt generation.
- Invoice generation.
- Completed sales history.

Support products and billable veterinary services.

The POS must use server-side financial calculations.

Never trust frontend-submitted totals, discounts, stock quantities or tax calculations.

### POS transaction integrity

When a sale is completed:

1. Authenticate the user.
2. Verify POS permissions.
3. Validate all selected products and services.
4. Check product prices against authorized server-side records.
5. Validate quantities.
6. Lock or safely verify stock where necessary.
7. Recalculate discounts and taxes.
8. Calculate the authoritative total.
9. Create the sale.
10. Create sale items.
11. Record payments.
12. Update invoice balances.
13. Deduct applicable stock.
14. Create inventory movement records.
15. Generate the sale reference.
16. Update related business summaries.
17. Record the audit event.
18. Commit the database transaction.

If any mandatory database operation fails, roll back the transaction.

Prevent:

- Duplicate checkout submissions.
- Double inventory deductions.
- Duplicate invoice creation.
- Duplicate payments.
- Invalid totals.
- Unauthorized discounts.
- Stock overselling.
- Incorrect cash change.
- Invalid partial-payment calculations.

Implement idempotency protection and concurrency-safe stock operations.

### Returns, refunds and voids

Implement controlled workflows for:

- Sales returns.
- Refunds.
- Sale cancellation.
- Invoice voiding where permitted.
- Payment reversals where applicable.

Every reversal must reference the original transaction and create corresponding traceable financial and inventory records.

Do not delete completed financial transactions to correct mistakes.

Use auditable reversal or adjustment workflows.

## 3.9 Invoices and Payments

Implement:

- Unique invoice references.
- Invoice creation.
- Invoice items.
- Invoice dates.
- Due dates.
- Customer information.
- Patient association.
- Tax breakdown.
- Discounts.
- Total amount.
- Amount paid.
- Outstanding balance.
- Invoice status.
- Payment records.
- Payment references.
- Payment history.
- Invoice printing.
- Invoice PDF generation.
- Receipt printing.

Support the configured payment methods:

- Cash.
- Mobile Money.
- Bank transfer.
- Card.
- Cheque.
- Other authorized methods.

Do not claim external payments are successful before receiving verified confirmation.

Implement proper payment reconciliation.

An invoice must reflect its actual outstanding balance.

Test full payments, partial payments, overpayments, cancelled payments and refunds according to the configured business rules.

## 3.10 Suppliers and Purchases

Implement supplier management:

- Supplier name.
- Contact person.
- Phone.
- Email.
- Physical address.
- Tax identification information where applicable.
- Payment terms.
- Supplier status.
- Notes.

Implement purchase workflows:

1. Select supplier.
2. Create purchase order.
3. Add products.
4. Enter quantities.
5. Record purchase prices.
6. Review totals.
7. Submit or approve according to permissions.
8. Receive purchased goods.
9. Record batches and expiries where applicable.
10. Update inventory.
11. Record supplier invoice information.
12. Record payment or outstanding payable.

Handle:

- Partial deliveries.
- Cancelled orders.
- Supplier returns.
- Purchase adjustments.
- Purchase history.
- Supplier balances.

Stock must not increase merely because a purchase order was created. It should increase through the proper goods-received workflow.

## 3.11 Expenses

Implement:

- Expense registration.
- Expense categories.
- Amount.
- Date.
- Payment method.
- Reference.
- Description.
- Supplier or payee where applicable.
- Attachment support.
- Approval status where required.
- Expense editing.
- Authorized cancellation.
- Expense history.

Connect expenses to financial reports.

Prevent unauthorized editing of approved expense records.

## 3.12 Reports and Analytics

Implement reports using real database data.

Include relevant reports for:

- Daily sales.
- Weekly sales.
- Monthly sales.
- Annual sales.
- Revenue by date.
- Revenue by service.
- Revenue by product.
- Profitability.
- Payments received.
- Outstanding invoices.
- Expenses.
- Purchase history.
- Supplier balances.
- Stock on hand.
- Low stock.
- Expired inventory.
- Inventory valuation.
- Patient registrations.
- Patients by species.
- Appointment performance.
- Consultation activity.
- Vaccination history.
- Staff activity.

Include date-range filtering.

Ensure the report calculations are accurate and clearly distinguish revenue, payments, expenses, inventory costs and estimated profit.

Do not present sales revenue as profit.

Implement authorized PDF and CSV export where applicable.

Every exported report must match the filters and values currently displayed.

## 3.13 Staff Management

Implement staff records containing relevant information:

- Staff identification.
- Name.
- Phone.
- Email.
- Role.
- Department.
- Professional position.
- Employment status.
- Registration date.
- Notes.

Where applicable, support veterinarian profiles, qualifications, registration details and assigned schedules.

Do not expose sensitive staff information to unauthorized users.

Implement staff status and account access separation so that disabling a staff member's login does not unnecessarily delete their historical clinical or financial records.

## 3.14 User Management and Permissions

Implement real user administration.

Support:

- User registration.
- User editing.
- User status management.
- Password reset.
- Account activation.
- Account suspension.
- Role assignment.
- Permission assignment.
- Login history.
- Session management.

Implement granular role-based access control.

Suggested roles, adjustable to the actual clinic structure:

- System Administrator.
- Clinic Owner.
- Veterinary Doctor.
- Veterinarian Assistant.
- Receptionist.
- Pharmacy Staff.
- Cashier.
- Accountant.
- Inventory Manager.

Apply permission checks on both frontend and backend.

Possible permission groups:

- View.
- Create.
- Edit.
- Delete.
- Approve.
- Dispense.
- Refund.
- Void.
- Export.
- Configure.

Hiding a frontend button is not sufficient security.

Every protected API must independently verify the user's permissions.

## 3.15 Settings and Clinic Configuration

Implement real configuration management for:

- Clinic name.
- Clinic logo.
- Business address.
- Phone.
- Email.
- Currency.
- Timezone.
- Date format.
- Invoice prefix.
- Receipt prefix.
- Financial and tax settings.
- Appointment settings.
- Patient configuration.
- Product categories.
- Payment methods.
- Roles and permissions.
- Notification preferences.
- Backup configuration.
- Integration settings.

Use Uganda-friendly defaults where appropriate, including UGX currency and Africa/Kampala timezone, while allowing authorized configuration.

Never hardcode tax rates or tax classifications without an authorized configuration source.

Ensure changing a setting does not silently alter previously completed financial transactions.

## 3.16 Audit Logs

Implement an actual audit-log system.

Record important events such as:

- Login.
- Logout.
- Failed login attempts.
- User creation.
- Permission changes.
- Patient creation and amendments.
- Clinical record amendments.
- Prescription changes.
- Inventory adjustments.
- Purchase approvals.
- POS sales.
- Payment records.
- Refunds.
- Invoice reversals.
- Configuration changes.
- Data exports.
- Backup operations.

Include:

- User identifier.
- Action.
- Module.
- Record reference.
- Timestamp.
- Relevant change metadata.
- Request or correlation reference where appropriate.

Protect audit records from ordinary modification and deletion.

Do not record passwords, payment secrets or sensitive authentication tokens.

## 3.17 Notifications and Alerts

Implement a centralized notification system.

Support relevant events:

- Upcoming appointments.
- Cancelled appointments.
- Overdue appointments.
- Vaccinations due.
- Overdue vaccinations.
- Low inventory.
- Medicine expiry.
- Pending purchases.
- Outstanding invoices.
- Payment confirmations.
- System errors.
- eFRIS integration failures.

Display notifications inside the application.

Provide read/unread status and appropriate filtering.

External delivery through SMS, WhatsApp, email or other providers must use real configured integrations. Do not display a sent status when only a local notification was created.

## 3.18 Help and Support

Ensure the Help & Support page is functional.

Include:

- User guidance.
- Module explanations.
- Frequently asked questions.
- Contact details.
- Application version.
- Support request workflow where configured.
- Error-reporting guidance.

Do not leave a decorative help link pointing nowhere.

---

# PART 4: VETERINARY-SPECIFIC DATA AND WORKFLOW INTEGRITY

Ensure the entire clinical workflow is properly connected.

The following workflow must function correctly where relevant modules exist:

**Owner Registration → Animal Registration → Appointment → Consultation → Examination → Diagnosis → Treatment Plan → Prescription → Medicine Dispensing → Invoice → Payment → Medical History Update → Follow-Up.**

The system must ensure that:

- Each animal belongs to the correct owner.
- Each consultation belongs to the correct animal.
- Each prescription references the appropriate clinical record.
- Each medicine dispensing operation references the relevant stock batch.
- Each vaccination is recorded in the patient's history.
- Each billable service is linked to the correct patient and invoice.
- Each payment belongs to the correct financial transaction.
- Historical clinical records remain accessible.
- Record amendments are traceable.

Implement appropriate validation for animal species, sex, age, weight, doses, dates and relevant clinical fields.

Do not automatically invent medication doses or present software-generated clinical recommendations as veterinary professional decisions.

Medication and prescription calculations must be traceable, appropriately validated and subject to veterinarian authorization where required.

For food-producing animals, support recording applicable medicine withdrawal information when that functionality is required by the clinic's workflows.

---

# PART 5: REAL DATABASE IMPLEMENTATION

## 5.1 Replace Local Storage Business Persistence

The production application must not use browser Local Storage as the primary database.

Move business records to the PHP backend and MySQL/MariaDB.

Local Storage may be used for non-sensitive preferences such as:

- Sidebar state.
- Theme preferences.
- Temporary UI settings.

Do not store the following as authoritative business records in Local Storage:

- Patient medical records.
- Customer records.
- User credentials.
- Payment records.
- Inventory balances.
- Financial transactions.
- Clinical records.
- Authorization information.

If the existing prototype contains sample or user-entered data, provide a safe data export and migration mechanism before replacing Local Storage functionality.

Include:

- Backup of existing browser data.
- Import preview.
- Validation.
- Duplicate detection.
- Error reporting.
- Import summary.
- Confirmation before writing records.

Never silently discard existing data.

## 5.2 MySQLi Database Architecture

Use PHP MySQLi with prepared statements.

Implement:

- Centralized connections.
- Secure environment configuration.
- Repository/data-access layer.
- Service layer.
- Controllers.
- Database migrations.
- Proper foreign keys.
- Appropriate indexes.
- Transactions.
- Consistent data types.
- Standardized errors.

Use InnoDB for transactional tables.

Use fixed-precision DECIMAL fields for monetary values.

Use proper date/time handling.

Implement unique constraints for identifiers and financial references.

Do not use concatenated SQL with user-provided values.

## 5.3 PostgreSQL Readiness

Prepare the application for a later PostgreSQL migration.

Separate business logic from MySQLi-specific code.

Introduce database contracts or interfaces and keep database-specific implementations within the infrastructure layer.

Minimize MySQL-specific SQL dependencies.

Document:

- MySQL-specific operations.
- PostgreSQL equivalents.
- Type differences.
- Identity and sequence handling.
- JSON handling.
- Date/time behavior.
- Transaction differences.
- Index differences.
- Migration order.
- Data validation requirements.

Do not claim that PostgreSQL is operational until a real PostgreSQL implementation and its tests exist.

---

# PART 6: UGANDA URA EFRIS INTEGRATION

The system must have a properly separated eFRIS integration module.

Prepare the architecture for:

- Integration configuration.
- Business identifiers.
- API client.
- Authentication adapter.
- Invoice mapping.
- Product and service tax mapping.
- Request construction.
- Response processing.
- Transaction references.
- Submission status.
- Retry management.
- Duplicate submission prevention.
- Logging.
- Reconciliation.
- Failure monitoring.
- Integration administration.

Never invent official URA endpoints, request structures, authentication methods, response codes, signing algorithms, tax classifications or credentials.

Use official URA specifications when supplied.

Clearly separate:

- Local invoice creation.
- Local invoice approval.
- Fiscal submission.
- Confirmed official fiscal acceptance.
- Rejected submissions.
- Pending synchronization.
- Reconciliation-required transactions.

Never label an internal invoice as an official fiscal invoice simply because it was created locally.

The POS and invoicing architecture must be prepared so that official fiscalization requirements can be implemented without rewriting the core sales workflow.

Create and maintain `EFRIS_INTEGRATION_README.md`.

Document any official API details, credentials, registrations, certification or external dependencies still required.

Do not claim actual URA compliance or successful integration before successful official end-to-end verification.

---

# PART 7: FINANCIAL DATA AND BUSINESS INTEGRITY

Financial operations require stricter controls than ordinary CRUD operations.

Implement:

- Unique transaction references.
- Proper invoice sequencing.
- Server-side decimal calculations.
- Configurable taxes.
- Discounts with permission restrictions.
- Payment allocations.
- Outstanding balance calculations.
- Cash reconciliation.
- Daily cashier closing where supported.
- Refund control.
- Void control.
- Expense approval where required.
- Purchase and supplier reconciliation.
- Financial audit history.

Ensure historical transactions cannot be silently modified by changing current configuration.

Where a correction is needed, implement a traceable correction, reversal or adjustment transaction.

Do not physically delete completed financial transactions.

Implement appropriate safeguards against duplicate payment submissions and duplicate sales.

---

# PART 8: SECURITY AND PRIVACY

Perform a complete security review.

Implement or verify:

## Authentication

- Secure password hashing.
- Login validation.
- Logout.
- Session expiration.
- Session ID regeneration.
- Password reset.
- Account activation.
- Account suspension.
- Login attempt protection.
- Secure session cookies.
- Optional multi-factor authentication architecture where appropriate.

Use secure password hashing supported by the installed PHP environment.

## Authorization

- Server-side permission checks.
- Role-based access control.
- Protected administrative endpoints.
- Protected clinical records.
- Financial operation permissions.
- Data-access restrictions.

## Application security

- SQL injection prevention.
- XSS protection.
- CSRF protection.
- Secure output escaping.
- Secure uploads.
- Request validation.
- API rate limiting where appropriate.
- Safe error handling.
- Protection against insecure direct object references.
- Protection against privilege escalation.
- Secure file access.
- Sensitive configuration protection.

## File security

Verify file types and contents.

Generate safe filenames.

Prevent executable uploads.

Limit file sizes.

Store private medical and business attachments outside the public web root and serve them through authorized endpoints.

## Production configuration

- Disable PHP error display in production.
- Enable protected error logging.
- Protect environment files.
- Restrict database privileges.
- Use HTTPS in production.
- Configure secure cookie flags.
- Remove development debugging endpoints.
- Restrict directory listing.
- Protect backup files.

Never expose passwords, database credentials, API tokens or private configuration values.

---

# PART 9: COMPLETE USER EXPERIENCE

Every visible interface element must work.

Audit all pages for:

- Functional buttons.
- Functional navigation.
- Functional search.
- Functional sorting.
- Functional filtering.
- Functional pagination.
- Working date pickers.
- Working forms.
- Working dropdowns.
- Working modals.
- Working contextual menus.
- Working file uploads.
- Working report downloads.
- Working print actions.
- Working notifications.
- Working settings.
- Working account actions.

Every action must have a clear result.

Implement:

- Success notifications.
- Error notifications.
- Loading states.
- Empty states.
- Validation feedback.
- Disabled states.
- Confirmation dialogs.
- Focus states.
- Keyboard navigation.
- Accessible labels.

Before any destructive or irreversible action, clearly explain what the user is about to do.

Require explicit confirmation for deleting records, cancelling transactions, issuing refunds, voiding invoices and other consequential actions.

Do not rely on browser alert, confirm or prompt as the primary interface.

Preserve the original dashboard style while improving usability.

---

# PART 10: PERFORMANCE AND SCALABILITY

Optimize the application for real operational usage.

Review:

- Slow SQL queries.
- Missing indexes.
- Duplicate API calls.
- N+1 queries.
- Unnecessary database requests.
- Large unpaginated datasets.
- Excessive frontend rendering.
- Large image uploads.
- Memory consumption.
- Long-running requests.
- Inefficient reports.
- Database connection handling.

Implement server-side pagination for large records.

Use appropriate filtering at database level.

Optimize dashboard queries.

Ensure multiple users can safely access the application simultaneously.

Test concurrent POS sales and inventory operations.

Do not sacrifice data integrity for performance.

---

# PART 11: BACKUPS, RESTORATION AND DISASTER RECOVERY

Implement a reliable backup and recovery mechanism.

Support:

- Database backup.
- File backup.
- Backup history.
- Backup verification.
- Secure storage.
- Restoration procedures.
- Backup integrity checking.
- Error reporting.

Protect backups from public access.

Do not claim that a backup is successful unless the output has been verified.

Test restoring the database into a clean test environment.

Provide clear instructions for restoring the application after a server failure.

---

# PART 12: AUTOMATED TESTING AND END-TO-END VERIFICATION

Do not rely exclusively on manually clicking through the dashboard.

Introduce suitable automated testing.

Use a test environment separate from actual clinic data.

## 12.1 Application startup tests

Verify:

- Apache configuration.
- PHP syntax.
- Required extensions.
- MySQL connection.
- Database schema installation.
- API routing.
- Static assets.
- Authentication.
- Application startup.
- Error logging.

## 12.2 Module testing

For every module, test:

- Create.
- Read.
- Update.
- Delete or archive.
- Search.
- Filtering.
- Sorting.
- Pagination.
- Authorization.
- Validation.
- Database persistence.
- Error handling.

## 12.3 Clinical workflow tests

Test:

1. Register an owner.
2. Register multiple animals for that owner.
3. Schedule an appointment.
4. Assign a veterinarian.
5. Record a consultation.
6. Create a diagnosis.
7. Record a treatment.
8. Create a prescription.
9. Dispense medicine.
10. Update the patient's medical history.
11. Record vaccination.
12. Schedule a follow-up.
13. Generate the relevant invoice.
14. Record payment.
15. Verify the entire patient history.

Verify that each record is associated with the correct owner, patient, staff member and transaction.

## 12.4 POS testing

Test:

- Single-item cash sale.
- Multi-item sale.
- Service-only sale.
- Product and service combined sale.
- Discounts.
- Configured tax.
- Partial payment.
- Full payment.
- Overpayment.
- Cash change.
- Insufficient inventory.
- Expired product.
- Duplicate checkout.
- Concurrent checkout.
- Failed payment.
- Failed database operation.
- Refund.
- Sale cancellation.
- Receipt printing.
- Invoice accuracy.
- Stock movement accuracy.
- Financial report accuracy.

Verify the actual database after each transaction.

## 12.5 Inventory testing

Test:

- New stock receipt.
- Multiple batches.
- Expiry management.
- Stock adjustments.
- Sales deductions.
- Medicine dispensing.
- Returns.
- Damaged stock.
- Expired stock.
- FEFO allocation.
- Simultaneous stock deductions.
- Inventory valuation.
- Stock movement history.

## 12.6 Security testing

Test:

- Unauthorized access.
- Invalid sessions.
- Privilege escalation.
- SQL injection.
- XSS.
- CSRF.
- Insecure file upload.
- Unauthorized data access.
- Sensitive information exposure.
- Invalid API requests.
- Repeated login attempts.

## 12.7 Data integrity testing

Test:

- Foreign key constraints.
- Unique identifiers.
- Transaction rollback.
- Concurrent operations.
- Duplicate requests.
- Historical transaction preservation.
- Backup restoration.
- Referential integrity.

## 12.8 Browser and responsive testing

Test the complete application on:

- Desktop.
- Tablet.
- Mobile.

Verify navigation, tables, forms, modals, charts, filters and critical workflows.

Correct all overflow, clipping and unusable layouts.

---

# PART 13: PRODUCTION DEPLOYMENT PREPARATION

XAMPP should be treated as the local development and testing environment, not as the default secure public production hosting configuration.

Prepare a clean production deployment process suitable for a properly configured PHP/MySQL hosting environment or server.

Provide:

- Environment configuration.
- Database installation.
- Production database credentials.
- HTTPS configuration.
- Application build/deployment instructions.
- Database migration procedures.
- Storage permissions.
- File permissions.
- Error logging.
- Backup configuration.
- Health checks.
- Monitoring guidance.
- Upgrade procedures.
- Rollback procedures.

Ensure the application runs correctly through its configured application base URL.

Do not hardcode localhost paths.

Ensure deployment does not require editing multiple files manually.

Create or update:

- `README.md`
- `XAMPP_SETUP.md`
- `PRODUCTION_DEPLOYMENT.md`
- `DATABASE_ARCHITECTURE.md`
- `POSTGRESQL_MIGRATION_GUIDE.md`
- `EFRIS_INTEGRATION_README.md`
- `SECURITY.md`
- `TESTING.md`
- `.env.example`

Keep all documentation synchronized with the actual implementation.

---

# PART 14: STRICT IMPLEMENTATION RULES

These instructions are mandatory.

1. Inspect before modifying.
2. Preserve existing functionality.
3. Do not replace working code unnecessarily.
4. Do not change the technology stack without a valid technical reason.
5. Do not implement fake database operations.
6. Do not leave placeholder buttons.
7. Do not leave empty event handlers.
8. Do not use fake success notifications.
9. Do not hardcode business statistics.
10. Do not use Local Storage as the production business database.
11. Do not allow unauthorized frontend-only operations.
12. Do not delete historical financial or clinical records casually.
13. Do not invent URA API specifications.
14. Do not expose credentials.
15. Do not claim untested functionality works.
16. Do not stop after fixing only the errors visible on the dashboard.
17. Do not ignore errors in secondary pages.
18. Do not remove features to make the application easier to complete.
19. Do not silently skip failing tests.
20. Do not claim production readiness where external services or critical test requirements remain unverified.

When fixing an error:

- Identify its root cause.
- Correct the underlying implementation.
- Check related modules for the same issue.
- Retest the affected workflow.
- Verify that the correction did not break another feature.

Work in manageable phases, but do not treat a phase as complete until its acceptance tests pass.

---

# PART 15: FINAL PRODUCTION-READINESS ACCEPTANCE CHECKLIST

The application must pass the following acceptance criteria.

## A. Architecture and installation

- [ ] Complete codebase audit performed.
- [ ] All pages and existing features inventoried.
- [ ] Application runs through XAMPP Apache.
- [ ] PHP and MySQLi configurations verified.
- [ ] Database installation works on a clean environment.
- [ ] Environment configuration is centralized.
- [ ] No exposed production credentials.
- [ ] No broken application routes.
- [ ] No missing assets or scripts.
- [ ] No critical PHP or JavaScript runtime errors.

## B. Clinical and veterinary workflows

- [ ] Owner management fully functional.
- [ ] Animal patient management fully functional.
- [ ] Patient profiles display correct history.
- [ ] Appointments work.
- [ ] Scheduling conflicts are handled.
- [ ] Consultations work.
- [ ] Medical records work.
- [ ] Vaccinations work.
- [ ] Prescriptions work.
- [ ] Medicine dispensing works.
- [ ] Relevant laboratory and treatment workflows work.
- [ ] Clinical histories remain traceable.
- [ ] Follow-up workflows work.

## C. Business and inventory

- [ ] Pharmacy management works.
- [ ] Product management works.
- [ ] Batch and expiry tracking works.
- [ ] Inventory adjustments work.
- [ ] Purchases work.
- [ ] Goods receiving works.
- [ ] Supplier management works.
- [ ] Stock movement tracking works.
- [ ] Low-stock notifications work.
- [ ] Expiry alerts work.
- [ ] Inventory valuation is accurate.

## D. POS and financial operations

- [ ] POS product selection works.
- [ ] Service billing works.
- [ ] Cart management works.
- [ ] Discounts are validated.
- [ ] Taxes are correctly configured.
- [ ] Server-side calculation is implemented.
- [ ] Payment records are accurate.
- [ ] Partial payments work where supported.
- [ ] Cash change calculation is correct.
- [ ] Duplicate submissions are prevented.
- [ ] Stock deductions are accurate.
- [ ] Transactions roll back correctly on failure.
- [ ] Invoices are generated correctly.
- [ ] Receipts are generated correctly.
- [ ] Returns and refunds work.
- [ ] Financial reconciliation works.
- [ ] Completed financial records remain auditable.

## E. Reports and administration

- [ ] Dashboard uses real database data.
- [ ] All charts use correct data.
- [ ] Sales reports are accurate.
- [ ] Financial reports are accurate.
- [ ] Inventory reports are accurate.
- [ ] Patient reports are accurate.
- [ ] Staff management works.
- [ ] User management works.
- [ ] Role permissions are enforced.
- [ ] Settings persist correctly.
- [ ] Audit logs record relevant actions.
- [ ] Notifications work.
- [ ] Help and support functionality works.

## F. Security

- [ ] Secure authentication implemented.
- [ ] Password hashing verified.
- [ ] Session security verified.
- [ ] Server-side authorization verified.
- [ ] SQL injection protection tested.
- [ ] XSS protection tested.
- [ ] CSRF protection tested.
- [ ] File uploads secured.
- [ ] Sensitive information protected.
- [ ] Access restrictions tested.
- [ ] Audit records protected.
- [ ] Production configuration hardened.

## G. Database and reliability

- [ ] All business records persist in MySQL/MariaDB.
- [ ] Prepared statements used.
- [ ] Database constraints work.
- [ ] Transactions work.
- [ ] Concurrency controls work.
- [ ] Data relationships verified.
- [ ] No orphaned transaction records.
- [ ] Backup successfully created.
- [ ] Backup successfully restored.
- [ ] PostgreSQL migration architecture documented.
- [ ] No misleading claims about PostgreSQL support.

## H. External integration readiness

- [ ] eFRIS module architecture implemented.
- [ ] Credentials are securely configured.
- [ ] Invoice mapping infrastructure exists.
- [ ] Submission and response handling infrastructure exists.
- [ ] Duplicate submission protection exists.
- [ ] Error and retry management exists.
- [ ] Integration logs work.
- [ ] Reconciliation workflow exists.
- [ ] Official URA specifications are documented as pending where unavailable.
- [ ] No false claims of official URA acceptance or certification.

## I. User experience

- [ ] Every sidebar item works.
- [ ] Every visible button works.
- [ ] Every modal works.
- [ ] Every form works.
- [ ] Search works.
- [ ] Filters work.
- [ ] Sorting works.
- [ ] Pagination works.
- [ ] Date-range selection works.
- [ ] Export functions work.
- [ ] Print functions work.
- [ ] Confirmation dialogs work.
- [ ] Error messages are understandable.
- [ ] Responsive layouts work.
- [ ] Keyboard accessibility is checked.

## J. Final verification

- [ ] Automated tests executed.
- [ ] Integration tests executed.
- [ ] Critical end-to-end workflows executed.
- [ ] POS tested against the actual database.
- [ ] Security tests executed.
- [ ] Browser testing completed.
- [ ] Critical defects resolved.
- [ ] High-priority defects resolved.
- [ ] Remaining limitations documented.
- [ ] Deployment instructions verified.
- [ ] Final implementation report generated.

---

# PART 16: MANDATORY FINAL DELIVERABLES

At the end, provide the following actual deliverables:

1. Complete updated source code.
2. Working backend implementation.
3. Database schema and migration files.
4. Environment configuration template.
5. Updated frontend connected to real backend APIs.
6. Working authentication and permissions.
7. Fully connected veterinary workflows.
8. Fully operational POS.
9. Actual inventory and financial management.
10. Database-driven dashboard and reports.
11. eFRIS integration infrastructure.
12. PostgreSQL migration documentation.
13. Security documentation.
14. Installation and deployment documentation.
15. Automated test files.
16. Test execution results.
17. Final production-readiness report.

The report must identify:

- Every module inspected.
- Every major issue discovered.
- Every correction implemented.
- Every feature connected to the database.
- Every major workflow tested.
- Every test that passed.
- Every test that failed.
- Every unresolved defect.
- Every external dependency still pending.
- The remaining production blockers.

For every feature, distinguish between:

- Implemented.
- Implemented and tested.
- Implemented but not fully tested.
- Partially implemented.
- Blocked by an external dependency.
- Not implemented.

Do not mark an item complete simply because its page exists.

Do not inflate test coverage or claim that all requirements passed when evidence is unavailable.

---

# FINAL EXECUTION COMMAND

Now begin working on the actual VetProCare repository.

First, inspect the entire project and establish the complete feature inventory.

Then implement the missing backend, database, security, validation, business rules and integrations needed to turn the current application into a real veterinary management system.

Work systematically across every page and module.

Retain the original VetProCare dashboard design.

Make all existing features functional, connect related workflows, and implement additional essential functionality that is genuinely required by the existing modules.

Do not ask me to repeat requirements already provided.

Do not stop to provide only plans or recommendations.

Do not leave any existing interface feature falsely represented as functional.

Test every completed workflow against the actual backend and database.

Fix discovered problems before moving to final verification.

**THE FINAL OBJECTIVE IS NOT A BEAUTIFUL DEMONSTRATION. IT IS A REAL, FUNCTIONAL, SECURE AND MAINTAINABLE VETERINARY MANAGEMENT SYSTEM THAT A VETERINARY BUSINESS CAN RELIABLY OPERATE.**

**BUILT WITH PURPOSE. DEVELOPED WITH PRECISION. DESIGNED FOR REAL-WORLD VETERINARY OPERATIONS.**