import React, { useEffect, useMemo, useState } from 'react';
import Timeline from 'react-calendar-timeline';
import 'react-calendar-timeline/lib/Timeline.css';
import './App.css';
import {
  DEFAULT_SERVICE_EXPERTS,
  STATUS_META,
  STATUS_ORDER,
  fetchSchedulerRecords
} from './zohoSchedulerData';

const HOUR = 60 * 60 * 1000;

function normalizeTitle(value) {
  return value.trim().toLowerCase();
}

function formatTime(value) {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit'
  }).format(value);
}

function formatDateTime(value) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  }).format(value);
}

function formatDuration(start, end) {
  const minutes = Math.max(0, Math.round((end.getTime() - start.getTime()) / 60000));
  const hours = Math.floor(minutes / 60);
  const remainder = minutes % 60;

  if (hours === 0) {
    return `${remainder} min`;
  }

  if (remainder === 0) {
    return `${hours} hr`;
  }

  return `${hours} hr ${remainder} min`;
}

function createTimelineWindow(records) {
  if (records.length === 0) {
    const start = new Date();
    start.setHours(7, 0, 0, 0);
    const end = new Date(start.getTime() + 11 * HOUR);
    return { start, end };
  }

  const earliest = Math.min(...records.map((record) => record.start.getTime()));
  const latest = Math.max(...records.map((record) => record.end.getTime()));

  return {
    start: new Date(earliest - HOUR),
    end: new Date(latest + HOUR)
  };
}

function createGroups(records) {
  const groupsByTitle = new Map(
    DEFAULT_SERVICE_EXPERTS.map((group) => [normalizeTitle(group.title), group])
  );
  const groups = [...DEFAULT_SERVICE_EXPERTS];

  records.forEach((record) => {
    const key = normalizeTitle(record.technicianName);
    if (!groupsByTitle.has(key)) {
      const group = { id: record.technicianId, title: record.technicianName };
      groupsByTitle.set(key, group);
      groups.splice(Math.max(groups.length - 1, 0), 0, group);
    }
  });

  return groups;
}

function groupIdFor(record, groups) {
  const match = groups.find((group) => normalizeTitle(group.title) === normalizeTitle(record.technicianName));
  return match ? match.id : 'unassigned';
}

function statusCount(records, statusKey) {
  if (statusKey === 'all') {
    return records.length;
  }

  return records.filter((record) => record.statusKey === statusKey).length;
}

function App() {
  const [records, setRecords] = useState([]);
  const [source, setSource] = useState('loading');
  const [error, setError] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedId, setSelectedId] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    fetchSchedulerRecords()
      .then((result) => {
        if (!isMounted) return;
        setRecords(result.records);
        setSource(result.source);
        setSelectedId(result.records[0]?.id || '');
        setError('');
      })
      .catch((loadError) => {
        if (!isMounted) return;
        setError(loadError.message || 'Unable to load scheduler records.');
        setSource('error');
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const groups = useMemo(() => createGroups(records), [records]);
  const filteredRecords = useMemo(() => {
    if (selectedStatus === 'all') {
      return records;
    }

    return records.filter((record) => record.statusKey === selectedStatus);
  }, [records, selectedStatus]);
  const selectedRecord = records.find((record) => record.id === selectedId) || filteredRecords[0];
  const timelineWindow = useMemo(() => createTimelineWindow(filteredRecords), [filteredRecords]);
  const timelineItems = useMemo(() => {
    return filteredRecords.map((record) => ({
      id: record.id,
      group: groupIdFor(record, groups),
      title: record.title,
      start_time: record.start.getTime(),
      end_time: record.end.getTime(),
      className: `status-${record.statusKey}`,
      itemProps: {
        'data-status': record.statusKey,
        'aria-label': `${record.title}, ${record.technicianName}, ${record.status}`
      }
    }));
  }, [filteredRecords, groups]);

  const blockedCount = statusCount(records, 'blocked') + statusCount(records, 'pending');
  const activeTechnicians = new Set(records.map((record) => record.technicianName)).size;
  const sourceLabel = source === 'demo' ? 'Demo data' : source === 'loading' ? 'Loading' : 'Proxy data';

  return (
    <main className="scheduler-shell">
      <header className="scheduler-header">
        <div>
          <p className="eyebrow">Zoho CRM / Creator fork</p>
          <h1>Scheduler operations board</h1>
          <p className="header-copy">
            Bookings are grouped by service expert and normalized around Event_Title,
            Start_Time, End_Time, Service_Experts, and status-se.
          </p>
        </div>
        <div className="sync-panel" aria-label="Data source status">
          <span className={`sync-dot ${error ? 'failed' : 'healthy'}`} />
          <span>{error ? 'Load failed' : sourceLabel}</span>
        </div>
      </header>

      <section className="metrics-strip" aria-label="Scheduler metrics">
        <div className="metric-block">
          <span className="metric-label">Bookings</span>
          <strong>{records.length}</strong>
        </div>
        <div className="metric-block">
          <span className="metric-label">Active experts</span>
          <strong>{activeTechnicians}</strong>
        </div>
        <div className="metric-block">
          <span className="metric-label">Pending / blocked</span>
          <strong>{blockedCount}</strong>
        </div>
        <div className="metric-block">
          <span className="metric-label">Status field</span>
          <strong>status-se</strong>
        </div>
      </section>

      <section className="workspace-grid">
        <section className="board-panel" aria-label="Dispatch timeline">
          <div className="board-toolbar">
            <div>
              <h2>Dispatch timeline</h2>
              <p>{filteredRecords.length} visible records from {formatTime(timelineWindow.start)} to {formatTime(timelineWindow.end)}</p>
            </div>
            <div className="status-filters" aria-label="Filter by status">
              {STATUS_ORDER.map((statusKey) => {
                const meta = STATUS_META[statusKey];
                const count = statusCount(records, statusKey);
                return (
                  <button
                    className={selectedStatus === statusKey ? 'selected' : ''}
                    key={statusKey}
                    onClick={() => setSelectedStatus(statusKey)}
                    type="button"
                  >
                    <span>{meta.label}</span>
                    <strong>{count}</strong>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="timeline-frame">
            {isLoading && <div className="state-message">Loading booking records...</div>}
            {!isLoading && error && <div className="state-message error-state">{error}</div>}
            {!isLoading && !error && timelineItems.length === 0 && (
              <div className="state-message">No bookings match this status.</div>
            )}
            {!isLoading && !error && timelineItems.length > 0 && (
              <Timeline
                groups={groups}
                items={timelineItems}
                defaultTimeStart={timelineWindow.start}
                defaultTimeEnd={timelineWindow.end}
                visibleTimeStart={timelineWindow.start.getTime()}
                visibleTimeEnd={timelineWindow.end.getTime()}
                canMove={false}
                canResize={false}
                itemHeightRatio={0.76}
                lineHeight={54}
                sidebarWidth={188}
                stackItems
                onItemSelect={(itemId) => setSelectedId(itemId)}
              />
            )}
          </div>
        </section>

        <aside className="inspector-panel" aria-label="Selected booking details">
          <div className="inspector-header">
            <p className="eyebrow">Selected booking</p>
            <h2>{selectedRecord?.title || 'No booking selected'}</h2>
          </div>

          {selectedRecord ? (
            <dl className="detail-list">
              <div>
                <dt>Status</dt>
                <dd><span className={`status-badge ${selectedRecord.statusKey}`}>{selectedRecord.status}</span></dd>
              </div>
              <div>
                <dt>Service expert</dt>
                <dd>{selectedRecord.technicianName}</dd>
              </div>
              <div>
                <dt>Start</dt>
                <dd>{formatDateTime(selectedRecord.start)}</dd>
              </div>
              <div>
                <dt>End</dt>
                <dd>{formatDateTime(selectedRecord.end)}</dd>
              </div>
              <div>
                <dt>Duration</dt>
                <dd>{formatDuration(selectedRecord.start, selectedRecord.end)}</dd>
              </div>
              <div>
                <dt>Source ID</dt>
                <dd>{selectedRecord.sourceId}</dd>
              </div>
            </dl>
          ) : (
            <p className="empty-copy">Choose a booking on the timeline to inspect the record.</p>
          )}
        </aside>
      </section>

      <section className="workflow-panel" aria-label="Zoho Creator workflow mapping">
        <div>
          <p className="eyebrow">Creator handoff</p>
          <h2>Create_Event to Book_an_Appointment</h2>
        </div>
        <div className="workflow-grid">
          <div>
            <span>Form</span>
            <strong>Create_Event</strong>
          </div>
          <div>
            <span>Report</span>
            <strong>Book_an_Appointment_Report</strong>
          </div>
          <div>
            <span>Status key</span>
            <strong>status-se</strong>
          </div>
          <div>
            <span>Write mode</span>
            <strong>Server/proxy only</strong>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;

