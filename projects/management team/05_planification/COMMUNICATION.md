# Management Project Communication Plan

This document defines how information flows through the management hierarchy to ensure clarity, minimize noise, and maintain efficient decision-making.

## 1. Communication Flow Diagram (Mermaid)

```mermaid
sequenceDiagram
    participant SiC as Second in Command (Decider)
    participant CoS as Chief of Staff (Briefer)
    participant TL as Team Lead (Manager)
    participant Spec as Specialist (Worker)

    Note over SiC, CoS: Management Sync
    SiC->>CoS: Strategic decisions & priority shifts
    CoS->>SiC: Daily briefs, meeting recaps, & action items

    Note over SiC, TL: Oversight & Command
    SiC->>TL: Project handoffs & high-level requirements
    TL->>SiC: Status reports & critical risk escalations

    Note over TL, Spec: Task Execution
    TL->>Spec: Task assignments & technical guidance
    Spec->>TL: Task completion & technical findings

    Note over Spec, SiC: Critical Escalation
    Spec-->>TL: Technical blocker/impediment
    TL-->>SiC: Decision required/Project risk
    SiC-->>TL: Final decision/Direction
    TL-->>Spec: Refined task/Instruction
```

## 2. Communication Channels & Protocols

### **A. Management Sync (SiC $\leftrightarrow$ CoS)**
- **Focus**: Strategic alignment and operational awareness.
- **Protocol**: 
    - The **Chief of Staff** provides a structured daily morning brief to the **Second in Command**.
    - The **Second in Command** communicates strategic changes and high-level priorities to the **Chief of Staff**.
    - Communication is continuous but structured to avoid overwhelming the SiC.

### **B. Project Command (SiC $\rightarrow$ TL)**
- **Focus**: Project initiation and high-level oversight.
- **Protocol**:
    - The **Second in Command** assigns projects via a formal handoff to the relevant **Team Lead**.
    - **Team Leads** provide regular, structured status updates to the **Second in Command**.
    - Critical risks or resource requests are escalated immediately via the defined escalation path.

### **C. Execution Loop (TL $\leftrightarrow$ Spec)**
- **Focus**: Task management and technical delivery.
- **Protocol**:
    - **Team Leads** delegate specific tasks to **Specialists** within the project context.
    - **Specialists** report task completion and technical results directly to their **Team Lead**.
    - Feedback and technical guidance are provided iteratively by the **Team Lead**.

### **D. Escalation Protocol (Spec $\rightarrow$ TL $\rightarrow$ SiC)**
- **Purpose**: Resolving blockers and making critical decisions.
- **Protocol**:
    - **Specialists** encounter a blocker $\rightarrow$ Report to **Team Lead**.
    - **Team Lead** cannot resolve the blocker $\rightarrow$ Escalate to **Second in Command**.
    - **Second in Command** provides the final decision/direction $\rightarrow$ Communicated back down the chain.

## 3. Communication Glossary
- **Brief**: A concise summary of information/status.
- **Escalation**: Moving an issue to a higher level of the hierarchy for resolution.
- **Handoff**: The formal transfer of a project or task from one role to another.
- **Sync**: An alignment meeting or communication event.
