Limit  (cost=14.56..14.57 rows=1 width=166) (actual time=0.083..0.084 rows=0.00 loops=1)
  Buffers: shared hit=4 dirtied=1
  ->  Sort  (cost=14.56..14.57 rows=1 width=166) (actual time=0.082..0.082 rows=0.00 loops=1)
        Sort Key: occurred_at DESC
        Sort Method: quicksort  Memory: 25kB
        Buffers: shared hit=4 dirtied=1
        ->  Seq Scan on enrollment_events  (cost=0.00..14.55 rows=1 width=166) (actual time=0.057..0.057 rows=0.00 loops=1)
              Filter: ((occurred_at >= '2025-12-20 00:00:00'::timestamp without time zone) AND ((dataset)::text = 'performance'::text) AND ((student_id)::text = '22000001'...
              Rows Removed by Filter: 3
              Buffers: shared hit=1 dirtied=1
Planning:
  Buffers: shared hit=58 read=3
Planning Time: 34.640 ms
Execution Time: 0.119 ms

Limit  (cost=1.06..1.07 rows=1 width=41) (actual time=0.029..0.029 rows=0.00 loops=1)
  Buffers: shared hit=1
  ->  Sort  (cost=1.06..1.07 rows=1 width=41) (actual time=0.028..0.028 rows=0.00 loops=1)
        Sort Key: occurred_at DESC
        Sort Method: quicksort  Memory: 25kB
        Buffers: shared hit=1
        ->  Seq Scan on enrollment_events  (cost=0.00..1.05 rows=1 width=41) (actual time=0.022..0.022 rows=0.00 loops=1)
              Filter: ((occurred_at >= '2025-12-20 00:00:00'::timestamp without time zone) AND ((dataset)::text = 'performance'::text) AND ((student_id)::text = '22000001'...
              Rows Removed by Filter: 3
              Buffers: shared hit=1
Planning:
  Buffers: shared hit=49 read=1 dirtied=3
Planning Time: 3.469 ms
Execution Time: 0.048 ms