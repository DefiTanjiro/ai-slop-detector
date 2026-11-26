# Moving exports off the nightly job

Exports used to run once a night. If you filed taxes on the 3rd, you waited until the 4th.

That was fine when we had forty customers. By September, 31 of the 112 billing tickets we got were some version of "where is yesterday's export", and two of them came from the same accountant on the same afternoon, which is how we noticed.

So we moved it. Exports now start when you click the button and take about four seconds for a typical month, longer for agencies with hundreds of clients.

Two things surprised us. Tax IDs were missing from the old file entirely, and nobody had complained, because the accountants were typing them in by hand. We added them.

The second surprise was smaller. People export the same month several times while they reconcile, so we keep the last five files for a day instead of regenerating each one.

If you filed with last month's export, run it again from Billing. The new file has the tax IDs.
