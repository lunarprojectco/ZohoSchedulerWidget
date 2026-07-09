export const DEFAULT_SERVICE_EXPERTS = [
  { id: '12v-1-pm', title: '12V - 1 (PM)' },
  { id: '12v-2-ds', title: '12V - 2 (DS)' },
  { id: 'justin', title: 'Justin' },
  { id: 'kory', title: 'Kory' },
  { id: 'detail-1', title: 'DETAIL 1' },
  { id: 'perry', title: 'Perry' },
  { id: 'tcs-body', title: 'TCS BODY' },
  { id: 'courtney', title: 'Courtney' },
  { id: 'taylor', title: 'Taylor' },
  { id: 'glen', title: 'Glen' },
  { id: 'graphics-jm', title: 'GRAPHICS (JM)' },
  { id: 'tony-scott', title: 'Tony Scott' },
  { id: 'unassigned', title: 'Unassigned' }
];

export const STATUS_ORDER = [
  'all',
  'scheduled',
  'confirmed',
  'pending',
  'in_progress',
  'complete',
  'blocked',
  'cancelled',
  'unknown'
];

export const STATUS_META = {
  all: { label: 'All', tone: 'neutral' },
  scheduled: { label: 'Scheduled', tone: 'blue' },
  confirmed: { label: 'Confirmed', tone: 'green' },
  pending: { label: 'Pending', tone: 'orange' },
  in_progress: { label: 'In progress', tone: 'purple' },
  complete: { label: 'Complete', tone: 'green' },
  blocked: { label: 'Blocked', tone: 'red' },
  cancelled: { label: 'Cancelled', tone: 'gray' },
  unknown: { label: 'Unknown', tone: 'gray' }
};

export const FIELD_ALIASES = {
  id: ['ID', 'id', 'record_id', 'Record_ID'],
  title: ['Event_Title', 'Event Title', 'Booking Number', 'Deal_Name', 'Subject', 'Name'],
  start: ['Start_Time', 'Start Time', 'Start_DateTime', 'Start DateTime', 'Start_Date_Time'],
  end: ['End_Time', 'End Time', 'End_DateTime', 'End DateTime', 'End_Date_Time'],
  serviceExperts: ['Service_Experts', 'Service Experts', 'Service Provider', 'Service_Provider', 'Technician', 'Technicians'],
  status: ['status-se', 'Status_SE', 'Status_Se', 'status_se', 'Status', 'status']
};

const DEMO_RECORDS = [
  {
    ID: 'demo-1001',
    Event_Title: 'AC no cooling diagnostic',
    Start_Time: demoDateAt(8, 30),
    End_Time: demoDateAt(10, 0),
    Service_Experts: 'Justin',
    'status-se': 'Confirmed',
    Customer: 'AIC demo customer'
  },
  {
    ID: 'demo-1002',
    Event_Title: 'Install prep - material review',
    Start_Time: demoDateAt(9, 15),
    End_Time: demoDateAt(11, 45),
    Service_Experts: 'Kory',
    'status-se': 'Scheduled',
    Customer: 'AIC demo customer'
  },
  {
    ID: 'demo-1003',
    Event_Title: 'Emergency service hold',
    Start_Time: demoDateAt(12, 0),
    End_Time: demoDateAt(13, 0),
    Service_Experts: 'Perry',
    'status-se': 'Pending',
    Customer: 'AIC demo customer'
  },
  {
    ID: 'demo-1004',
    Event_Title: 'Follow-up call and estimate',
    Start_Time: demoDateAt(14, 0),
    End_Time: demoDateAt(15, 30),
    Service_Experts: 'Courtney',
    'status-se': 'Blocked',
    Customer: 'AIC demo customer'
  }
];

function demoDateAt(hour, minute) {
  const date = new Date();
  date.setHours(hour, minute, 0, 0);
  return date.toISOString();
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function displayValue(value) {
  if (Array.isArray(value)) {
    return value.map(displayValue).filter(Boolean).join(', ');
  }

  if (isObject(value)) {
    return (
      value.display_value ||
      value.name ||
      value.Name ||
      value.value ||
      value.Value ||
      value.id ||
      value.ID ||
      ''
    );
  }

  if (value === null || value === undefined) {
    return '';
  }

  return String(value);
}

export function readField(record, aliases) {
  const containers = [record, record?.fields, record?.data];

  for (const container of containers) {
    if (!isObject(container)) {
      continue;
    }

    for (const alias of aliases) {
      if (Object.prototype.hasOwnProperty.call(container, alias)) {
        const value = container[alias];
        if (value !== null && value !== undefined && value !== '') {
          return value;
        }
      }
    }
  }

  return undefined;
}

function slugify(value) {
  return displayValue(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'unassigned';
}

function statusKey(value) {
  const normalized = displayValue(value)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');

  if (!normalized) {
    return 'unknown';
  }

  if (STATUS_META[normalized]) {
    return normalized;
  }

  if (normalized.includes('confirm')) return 'confirmed';
  if (normalized.includes('progress') || normalized.includes('route') || normalized.includes('working')) return 'in_progress';
  if (normalized.includes('complete') || normalized.includes('done')) return 'complete';
  if (normalized.includes('cancel')) return 'cancelled';
  if (normalized.includes('block') || normalized.includes('hold')) return 'blocked';
  if (normalized.includes('pending') || normalized.includes('wait')) return 'pending';
  if (normalized.includes('schedule') || normalized.includes('book')) return 'scheduled';

  return 'unknown';
}

function toList(value) {
  if (Array.isArray(value)) {
    return value.length > 0 ? value : ['Unassigned'];
  }

  const rendered = displayValue(value);
  if (!rendered) {
    return ['Unassigned'];
  }

  return rendered.split(',').map((part) => part.trim()).filter(Boolean);
}

function toDate(value, fallback) {
  const parsed = value instanceof Date ? value : new Date(value);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed;
}

function normalizeRecord(record, index, expertValue, expertIndex) {
  const fallbackStart = new Date();
  fallbackStart.setHours(8 + index, 0, 0, 0);
  const start = toDate(readField(record, FIELD_ALIASES.start), fallbackStart);
  const fallbackEnd = new Date(start.getTime() + 60 * 60 * 1000);
  const end = toDate(readField(record, FIELD_ALIASES.end), fallbackEnd);
  const rawStatus = readField(record, FIELD_ALIASES.status);
  const expertName = displayValue(expertValue) || 'Unassigned';
  const baseId = displayValue(readField(record, FIELD_ALIASES.id)) || `record-${index + 1}`;

  return {
    id: `${baseId}-${expertIndex + 1}`,
    sourceId: baseId,
    title: displayValue(readField(record, FIELD_ALIASES.title)) || `Booking ${index + 1}`,
    start,
    end,
    technicianName: expertName,
    technicianId: slugify(expertName),
    status: displayValue(rawStatus) || 'Unknown',
    statusKey: statusKey(rawStatus),
    customer: displayValue(record.Customer || record.Customer_Name || record.Account_Name),
    raw: record
  };
}

export function normalizeSchedulerRecords(records) {
  return records.flatMap((record, index) => {
    const experts = toList(readField(record, FIELD_ALIASES.serviceExperts));
    return experts.map((expert, expertIndex) => normalizeRecord(record, index, expert, expertIndex));
  });
}

export async function fetchSchedulerRecords() {
  const proxyUrl = process.env.REACT_APP_ZOHO_SCHEDULER_PROXY_URL;

  if (!proxyUrl) {
    return {
      source: 'demo',
      records: normalizeSchedulerRecords(DEMO_RECORDS)
    };
  }

  const response = await fetch(proxyUrl, {
    headers: {
      Accept: 'application/json'
    }
  });

  if (!response.ok) {
    throw new Error(`Scheduler proxy returned ${response.status}`);
  }

  const payload = await response.json();
  const records = Array.isArray(payload)
    ? payload
    : payload.data || payload.records || payload.appointments || [];

  return {
    source: proxyUrl,
    records: normalizeSchedulerRecords(records)
  };
}
