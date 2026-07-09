# Zoho Creator `status-se` Scheduler Workflow

## Verified Local Context

This repository contains a React scheduler widget. The field names below come from the pasted Deluge snippets in the working request and from the current widget refactor. The screenshot files named in the request were not present in this repository, so this document does not claim to verify screenshot-only details.

## Canonical Flow

1. Open the `Create_Event` form in a dialog.
2. Capture `Event_Title`, `Start_Time`, `End_Time`, `Service_Experts`, and the status field referred to as `status-se`.
3. Insert one `Book_an_Appointment` record per selected service expert.
4. Return the user to `Book_an_Appointment_Report`.
5. The React widget reads those records and groups them by service expert.

## Deluge Pattern

Use the actual Zoho Creator field link name for the status assignment. If `status-se` is a UI identifier rather than a Deluge field link name, replace `Status_SE` below with the real field link name from Creator.

```deluge
assigntechlist = input.Service_Experts;

for each assigntech in assigntechlist
{
    newrec = insert into Book_an_Appointment
    [
        Event_Title = input.Event_Title
        Start_Time = input.Start_Time
        End_Time = input.End_Time
        Status_SE = input.Status_SE
        Added_User = zoho.loginuser
        Service_Experts = assigntech
    ];
}

openUrl("#Report:Book_an_Appointment_Report", "same window");
```

## Notes From the Pasted Snippet

The pasted loop assigned `assigntech = input.Service_Experts` inside the loop. That would reuse the whole selected list for every insert instead of the current loop item. The corrected pattern above assigns `Service_Experts = assigntech`.

The pasted snippet also called `assigntechlist.deleteKey("Event_Title")`. That operation does not belong in the one-record-per-service-expert insert flow unless `Service_Experts` is actually a map-like structure. I cannot confirm that from the repository.

## Widget Mapping

The React data adapter checks `status-se` first, then these aliases:

```text
Status_SE
Status_Se
status_se
Status
status
```

The service expert field checks `Service_Experts` first, then these aliases:

```text
Service Experts
Service Provider
Service_Provider
Technician
Technicians
```

## Security Boundary

Do not put Zoho OAuth tokens in this React widget. Use a backend proxy to call Zoho and return only scheduler records to the browser.
