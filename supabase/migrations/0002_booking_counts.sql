create view booking_counts
with (security_invoker = true) as
select preferred_date, count(*) as count
from leads
where type = 'booking' and preferred_date is not null
group by preferred_date;

grant select on booking_counts to anon;
