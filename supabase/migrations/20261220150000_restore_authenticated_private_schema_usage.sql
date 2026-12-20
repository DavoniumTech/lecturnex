-- The public invoker wrapper calls a SECURITY DEFINER function in the private schema.
-- Authenticated users need schema USAGE for the wrapper to execute the device binding check.
-- No table privileges are granted; the private table remains inaccessible to clients.
grant usage on schema private to authenticated;
