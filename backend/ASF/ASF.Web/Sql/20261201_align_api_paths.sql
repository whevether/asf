BEGIN;

UPDATE public.asf_apis SET path = '/api/asf/country/details'
WHERE id = 478196932382978048 AND lower(path) = '/api/asf/country/getdetails';

UPDATE public.asf_apis SET path = '/api/asf/appsetting/getappsetting(/[0-9]{1,19})?'
WHERE id = 627426981067579392 AND lower(path) = '/api/asf/membersetting/getappsetting';

INSERT INTO public.asf_apis
  (id, permission_id, name, status, type, path, http_methods, is_logger, description, is_system, tenancy_id, create_time)
SELECT 86, 3, '修改账户名', 1, 2, '/api/asf/account/modifyusername', 'put', 1, '修改账户名权限', 1, 1, CURRENT_TIMESTAMP
WHERE NOT EXISTS (
  SELECT 1 FROM public.asf_apis WHERE lower(path) = '/api/asf/account/modifyusername'
);

COMMIT;
