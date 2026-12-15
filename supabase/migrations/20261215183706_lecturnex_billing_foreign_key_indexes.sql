-- Cover the private billing foreign keys for predictable delete/update joins.
create index if not exists billing_subscriptions_customer_owner_provider_idx
  on private.billing_subscriptions (customer_id, owner_user_id, provider);

create index if not exists billing_subscriptions_plan_key_idx
  on private.billing_subscriptions (plan_key);
