export interface RoadmapProject {
  id: string;
  title: { en: string; vi: string };
  focus: { en: string; vi: string };
  topics: string[];
}

export const roadmap: RoadmapProject[] = [
  { id: '01', title: { en: 'Multi-tenant SaaS platform', vi: 'Nền tảng SaaS đa khách hàng' }, focus: { en: 'Tenant isolation, access control, auditability, and reliable background work.', vi: 'Cách ly tenant, kiểm soát truy cập, kiểm toán và xử lý nền tin cậy.' }, topics: ['PostgreSQL', 'Redis', 'RBAC', 'Docker', 'CI/CD'] },
  { id: '02', title: { en: 'AI knowledge assistant', vi: 'Trợ lý tri thức AI' }, focus: { en: 'Document retrieval with evaluation, security, and cost visibility.', vi: 'Truy xuất tài liệu kèm đánh giá, bảo mật và theo dõi chi phí.' }, topics: ['RAG', 'Embeddings', 'Vector search', 'Evaluation'] },
  { id: '03', title: { en: 'Workflow automation platform', vi: 'Nền tảng tự động hóa quy trình' }, focus: { en: 'Recoverable event processing with retries and idempotency.', vi: 'Xử lý sự kiện có thể phục hồi với retry và idempotency.' }, topics: ['Webhooks', 'Queues', 'Scheduled jobs', 'Monitoring'] },
  { id: '04', title: { en: 'E-commerce backend', vi: 'Backend thương mại điện tử' }, focus: { en: 'Inventory and order consistency under concurrent updates.', vi: 'Đảm bảo tồn kho và đơn hàng nhất quán khi cập nhật đồng thời.' }, topics: ['Transactions', 'Concurrency', 'Caching', 'API security'] },
  { id: '05', title: { en: 'Real-time monitoring dashboard', vi: 'Dashboard giám sát thời gian thực' }, focus: { en: 'A responsive interface for live service and job metrics.', vi: 'Giao diện đáp ứng cho chỉ số dịch vụ và công việc trực tiếp.' }, topics: ['React', 'SSE or WebSockets', 'Metrics'] },
  { id: '06', title: { en: 'AI code review assistant', vi: 'Trợ lý AI rà soát mã nguồn' }, focus: { en: 'Structured suggestions that remain subject to human review.', vi: 'Đề xuất có cấu trúc và luôn cần con người rà soát.' }, topics: ['GitHub API', 'Static analysis', 'Evaluation', 'Security'] },
  { id: '07', title: { en: 'Distributed job processing', vi: 'Hệ thống xử lý công việc phân tán' }, focus: { en: 'Worker recovery, retry limits, and dead-letter handling.', vi: 'Phục hồi worker, giới hạn retry và xử lý dead-letter.' }, topics: ['Message queues', 'Workers', 'Observability'] },
  { id: '08', title: { en: 'Cloud and DevOps lab', vi: 'Thực hành cloud và DevOps' }, focus: { en: 'Reproducible deployment and infrastructure with cost and security notes.', vi: 'Triển khai và hạ tầng tái lập kèm ghi chú chi phí và bảo mật.' }, topics: ['Docker', 'IaC', 'GitHub Actions', 'AWS'] },
];
