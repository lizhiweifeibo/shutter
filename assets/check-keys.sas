/* Demonstration only. Synthetic data. Run in a clean WORK library.
   Key = id + visit. The two example tables each have four rows.
   Expected: only_dev = 02/1, only_qc = 02/2. */
data work.demo_dev;
  length id $2;
  input id $ visit value;
  datalines;
01 1 50
01 2 56
02 1 60
03 1 72
;
run;

data work.demo_qc;
  length id $2;
  input id $ visit value;
  datalines;
01 1 50
01 2 55
02 2 60
03 1 72
;
run;

proc sql;
  /* Check the key in each table first. */
  create table work.dup_dev as
    select id, visit, count(*) as n
    from work.demo_dev group by id, visit having count(*) > 1;
  create table work.dup_qc as
    select id, visit, count(*) as n
    from work.demo_qc group by id, visit having count(*) > 1;

  /* Compare the presence of keys in both directions. */
  create table work.only_dev as
    select a.* from work.demo_dev as a
    where not exists
      (select 1 from work.demo_qc as b
       where a.id=b.id and a.visit=b.visit);
  create table work.only_qc as
    select b.* from work.demo_qc as b
    where not exists
      (select 1 from work.demo_dev as a
       where a.id=b.id and a.visit=b.visit);

  /* For this example, keys are unique and values are integers.
     Expected difference on the shared key: 01/2, 56 vs 55. */
  create table work.value_diff as
    select a.id, a.visit, a.value as dev_value, b.value as qc_value
    from work.demo_dev as a inner join work.demo_qc as b
    on a.id=b.id and a.visit=b.visit
    where a.value ne b.value;
quit;

proc print data=work.only_dev; run;
proc print data=work.only_qc; run;
proc print data=work.value_diff; run;
