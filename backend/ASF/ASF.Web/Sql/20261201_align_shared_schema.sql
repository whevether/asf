-- Run once per existing PostgreSQL database. Set the session TimeZone to the zone
-- in which legacy timestamps were recorded before running this transaction.
BEGIN;

DO $$
DECLARE
  column_info record;
BEGIN
  FOR column_info IN
    SELECT column_name FROM information_schema.columns
    WHERE table_schema = 'public' AND table_name = 'asf_app_setting'
      AND column_name IN ('content ', 'down_url ', 'os_type ', 'update_status ',
                          'version_name ', 'version_no ', 'wrap_size ')
  LOOP
    EXECUTE format('ALTER TABLE public.asf_app_setting RENAME COLUMN %I TO %I',
                   column_info.column_name, rtrim(column_info.column_name));
  END LOOP;

  FOR column_info IN
    SELECT table_name, column_name FROM information_schema.columns
    WHERE table_schema = 'public' AND data_type = 'timestamp without time zone'
      AND column_name IN ('create_time', 'add_time', 'update_time')
      AND table_name IN ('asf_account_post', 'asf_account_role', 'asf_accounts',
                         'asf_apis', 'asf_app_setting', 'asf_country', 'asf_department',
                         'asf_department_role', 'asf_dictionary', 'asf_loginfos',
                         'asf_permission', 'asf_permission_menu', 'asf_post', 'asf_role',
                         'asf_role_permission', 'asf_security_token', 'asf_tenancy', 'asf_translate')
  LOOP
    EXECUTE format('ALTER TABLE public.%I ALTER COLUMN %I TYPE timestamptz(6) USING %I AT TIME ZONE current_setting(''TimeZone'')',
                   column_info.table_name, column_info.column_name, column_info.column_name);
  END LOOP;

  IF EXISTS (SELECT 1 FROM information_schema.columns
             WHERE table_schema = 'public' AND table_name = 'asf_country'
               AND column_name = 'currency_type' AND is_nullable = 'NO') THEN
    ALTER TABLE public.asf_country ALTER COLUMN currency_type DROP NOT NULL;
  END IF;
END $$;

ALTER TABLE public.asf_apis ALTER COLUMN path TYPE varchar(2000);
ALTER TABLE public.asf_loginfos ALTER COLUMN api_address TYPE varchar(2000),
                               ALTER COLUMN remark TYPE varchar(2000);
ALTER TABLE public.asf_permission_menu ALTER COLUMN description TYPE varchar(2000),
                                      ALTER COLUMN translate TYPE varchar(2000);
ALTER TABLE public.asf_translate ALTER COLUMN key TYPE varchar(2000);

COMMIT;
