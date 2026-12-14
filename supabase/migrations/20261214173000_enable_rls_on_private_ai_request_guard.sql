-- Defence in depth: the reservation table is private and accessed only by controlled functions.
alter table private.ai_request_guard enable row level security;
comment on table private.ai_request_guard is 'Private server-side AI request reservations. Direct client access is blocked; controlled access is through authenticated reservation functions.';
