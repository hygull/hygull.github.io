# AWS SAA-C03 poster cards

Hidden study material, not linked from the site. AI-generated posters (Gemini), kept as given and cross-checked against the
SAA-C03 exam guide and the [AWS quick slides](../aws-saa-slides.html). Corrections are listed here; the posters themselves are
not edited.

Naming: `00-...` for the overall plan, `topic-NN-<name>` for one topic of the 14-topic plan.

| File | Covers | Cross-check |
| --- | --- | --- |
| `00-study-plan-part-1.jpg` | Exam domains, topics 1 to 8 | Domain weights are right (Secure 30, Resilient 26, High-performing 24, Cost 20). Topic 7 groups KMS, Secrets Manager and WAF under "Monitoring and cost"; in the exam they count towards the Secure domain. |
| `00-study-plan-part-2.jpg` | Topics 9 to 14 | Matches the slides. |
| `topic-01-foundations-security.jpg` | Topic 1 | "30% exam weight" is the whole Secure domain, not Topic 1 alone. An AZ is one or more data centres (not one), with single-digit millisecond latency between AZs. SCPs restrict member accounts, including their root user, but never the management account. |
| `topic-01-setup-guide.png` | Topic 1: account setup, Identity Center, regions, edge, Local Zones | Added to the slides: how to pick a region (data residency, latency, services, price) and Local Zones, Wavelength, Outposts. The slides use a 5 dollar monthly budget plus a zero-spend budget instead of the poster's 10 dollar alarm; either is fine. |
| `topic-01-iam-organizations.png` | Topic 1: shared responsibility, IAM, policies, Organizations | Added to the slides: IAM credential report, IAM Access Analyzer, cross-account access with AssumeRole. "Users and groups: humans with passwords/keys": for people, IAM Identity Center is now preferred over IAM users. |
| `topic-02-networking.png` | Topic 2 | A private subnet is one with no route to the internet gateway; the NAT route is optional and only gives outbound access. Security groups attach to the network interface ("instance-level" is a simplification). Direct Connect also comes as hosted connections and is not encrypted by default (add MACsec or a VPN). |
| `topic-03-compute-scaling.png` | Topic 3 | Lambda's maximum run time is now 30 minutes, not 15. "Up to 72%" is the top tier only (Standard RIs, EC2 Instance Savings Plans); Convertible RIs and Compute Savings Plans reach 66%. Spot up to 90%, the 2-minute notice and GWLB at layer 3 are right. |
| `topic-04-storage-cdn.png` | Topic 4 | "Glacier" is three classes (Instant: ms, Flexible: minutes to 12 h, Deep Archive: 12 to 48 h); One Zone-IA and EFS One Zone are missing. |
| `topic-05-databases.png` | Topic 5 | ElastiCache also offers Valkey now. "Sync failover" holds for a Multi-AZ instance; a Multi-AZ DB cluster replicates semi-synchronously and its two standbys serve reads. |
| `topic-06-decoupling-dr.png` | Topic 6 | SQS Standard is at-least-once delivery (duplicates possible), not "best effort". FIFO keeps order within a message group. Route 53 also has geoproximity and IP-based routing. AWS calls active-active "multi-site active/active". |
| `topic-07-security-monitoring-cost.png` | Topic 7 | SSM Parameter Store standard parameters have no charge; advanced ones are paid, so "free tier" is only half right. Inspector also scans Lambda. GuardDuty reads its own copies of CloudTrail, Flow Logs and DNS logs; you do not turn them on for it. |
| `topic-08-migration-analytics.png` | Overlaps topics 9 to 12 | Content is covered in topics 9, 10, 11 and 12; the plan keeps topic 8 for practice and review (Well-Architected, mock exams). "Global Accelerator: non-HTTP" undersells it: it handles any TCP or UDP traffic, HTTP included. |
| `topic-09-hybrid-migration.png` | Topic 9 | Snowmobile and Snowcone are no longer offered, and since 7 Nov 2025 Snowball Edge is for existing customers only; AWS points new customers to DataSync, Data Transfer Terminal or partners. The exam may still ask about Snowball. |
| `topic-10-streaming-analytics.png` | Topic 10 | Kinesis Data Firehose is now Amazon Data Firehose. |
| `topic-11-iac-orchestration.png` | Topic 11 | Right, with context: Beanstalk is the default "least overhead web app" answer, but containers point to Fargate and event-driven code to Lambda. Beanstalk itself is free; the EC2 and load balancer it starts are not. Blue/green in Beanstalk is a cloned environment plus a URL swap, not a deployment policy. |
| `topic-12-global-security.png` | Topic 12 | The DDoS Response Team (DRT) is now the Shield Response Team (SRT). Inspector also scans Lambda functions. |
| `topic-13-extra-storage.png` | Topic 13 | FSx for Lustre "sub-ms latency" is right (AWS's own wording). FSx for NetApp ONTAP and OpenZFS are not on the poster. |
| `topic-14-exam-keywords.png` | Topic 14 | Matches the slides. |
