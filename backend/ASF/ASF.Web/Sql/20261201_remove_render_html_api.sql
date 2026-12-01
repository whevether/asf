BEGIN;

DELETE FROM public.asf_apis
WHERE lower(path) = '/api/asf/member/getabout';

COMMIT;
