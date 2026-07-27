-- Run this AFTER you've signed up once through /login in the admin app
-- using getmeomi@gmail.com. This promotes that account to admin.

update public.profiles set role = 'admin'
where id = (select id from auth.users where email = 'getmeomi@gmail.com');
