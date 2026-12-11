## NPP Services

The [_service_ enumeration](#cdr-banking-api_schemas_tocSnpppaymentservicev2) provides the values for specifying New Payments Platform (NPP) payments by their NPP service category. These are explained in the following table:

**NPP Payment Service Codes**

| Value | Description |
| ----- | ----------- |
| X2P1 | Osko payment service using the X2P1 Business Service.<br/><br/>Note: X2P1 is scheduled to be decommissioned from the NPP on 3 May 2027. |
| SCT | Single Credit Transfer (SCT) means a credit payment message sent over the NPP.<br/><br/>Note: On and from 3 May 2027, Osko service payments are included within SCT. |
| SCTXBRDR | SCTXBRDR refers to the payment service that processes inbound international payments routed into domestic Australian bank accounts. |
| CATSCT | Category Purpose Payments denote categorised payments for super, tax and payroll payments. This service helps third parties to instruct financial institutions on the purpose of the payment and priority. These payments may represent additional reference information in the payment message, which can be presented to the payee. For example, "Adjustment pay for week ending 20/1/19" or "Commission payment for Quarter 1", up to date details of hours paid, superannuation contributions or details relevant to the employee payslip. |
