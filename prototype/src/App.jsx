import React, { useState, useEffect } from 'react';
import {
  Home,
  PlusCircle,
  BarChart3,
  Award,
  ClipboardList,
  ShieldCheck,
  Compass,
  CheckCircle2,
  X,
  Store,
  HeartHandshake,
  Bike,
} from 'lucide-react';
import { UtilityBar } from './components/UtilityBar';
import { JourneyMapModal } from './components/JourneyMapModal';
import { useLanguage } from './context/LanguageContext';
import { RoleSelectionScreen, OrgVerificationScreen } from './screens/OnboardingScreens';
import {
  DonorDashboardScreen,
  CreateDonationScreen,
  FoodSafetyReviewScreen,
  SmartMatchingScreen,
  AllocationModeScreen,
} from './screens/DonorScreens';
import {
  RecipientDashboardScreen,
  RecipientRequestFormScreen,
  AllocationResultScreen,
  DeliveryMethodScreen,
} from './screens/RecipientScreens';
import {
  VolunteerDashboardScreen,
  MissionDetailsScreen,
  PickupVerificationScreen,
  DeliveryVerificationScreen,
} from './screens/VolunteerScreens';
import {
  ImpactDashboardScreen,
  GamificationScreen,
  AdminModerationScreen,
} from './screens/ImpactAndAdminScreens';
import {
  INITIAL_DONATION,
  VOLUNTEER_MISSIONS,
  ADMIN_INITIAL_QUEUES,
} from './data/mockData';

export default function App() {
  const { lang, setLang, t } = useLanguage();
  const [role, setRole] = useState('donor');
  const [screen, setScreen] = useState('wf01'); // Start at WF 01 Role Selection
  const [lowData, setLowData] = useState(false);
  const [showJourneyMap, setShowJourneyMap] = useState(false);
  const [toast, setToast] = useState(null);

  // Shared state across all three user journeys
  const [donation, setDonation] = useState(INITIAL_DONATION);
  const [allocationOpen, setAllocationOpen] = useState(true);
  const [requestedQty, setRequestedQty] = useState(60);
  const [missions, setMissions] = useState(VOLUNTEER_MISSIONS);
  const [selectedMissionId, setSelectedMissionId] = useState('0231');
  const [pickedUpQty, setPickedUpQty] = useState(60);
  const [verifiedDeliveryBonus, setVerifiedDeliveryBonus] = useState(0);
  const [volunteerVerifiedCount, setVolunteerVerifiedCount] = useState(7);
  const [volunteerBonusPts, setVolunteerBonusPts] = useState(0);
  const [adminQueues, setAdminQueues] = useState(ADMIN_INITIAL_QUEUES);

  useEffect(() => {
    document.documentElement.setAttribute('data-low-data', lowData ? 'true' : 'false');
  }, [lowData]);

  const notify = (msg) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  // Direct role switch without credentials
  const handleSelectRole = (nextRole) => {
    setRole(nextRole);
    if (nextRole === 'donor') setScreen('wf02');
    else if (nextRole === 'recipient' || nextRole === 'household') setScreen('wf07');
    else if (nextRole === 'volunteer') setScreen('wf11');
    else if (nextRole === 'admin') setScreen('wf17');
  };

  const selectedMission = missions.find((m) => m.id === selectedMissionId) || missions[0];

  // Role-aware navigation items (Desktop sidebar + Mobile bottom nav)
  const getNavItems = () => {
    if (role === 'donor') {
      return [
        { id: 'wf02', label: t('home'), Icon: Home },
        { id: 'wf03', label: t('donate'), Icon: PlusCircle },
        { id: 'wf15', label: t('impact'), Icon: BarChart3 },
        { id: 'wf16a', label: t('rewards'), Icon: Award },
      ];
    }
    if (role === 'recipient' || role === 'household') {
      return [
        { id: 'wf07', label: t('home'), Icon: Home },
        { id: 'wf08', label: t('request'), Icon: ClipboardList },
        { id: 'wf09', label: t('status'), Icon: CheckCircle2 },
        { id: 'wf10', label: t('delivery'), Icon: Compass },
      ];
    }
    if (role === 'volunteer') {
      return [
        { id: 'wf11', label: t('missions'), Icon: Compass },
        { id: 'wf12', label: t('active'), Icon: ClipboardList },
        { id: 'wf16b', label: t('rewards'), Icon: Award },
        { id: 'wf15', label: t('impact'), Icon: BarChart3 },
      ];
    }
    return [
      { id: 'wf17', label: t('queue'), Icon: ShieldCheck },
      { id: 'wf15', label: t('impact'), Icon: BarChart3 },
      { id: 'wf01b', label: t('orgVerify'), Icon: CheckCircle2 },
    ];
  };

  const navItems = getNavItems();
  const workspaceRoles = [
    { id: 'donor', label: t('role_donor'), description: t('role_donor_desc'), Icon: Store },
    { id: 'recipient', label: t('role_recipient'), description: t('role_recipient_desc'), Icon: HeartHandshake },
    { id: 'volunteer', label: t('role_volunteer'), description: t('role_volunteer_desc'), Icon: Bike },
    { id: 'household', label: t('role_household'), description: t('role_household_desc'), Icon: Home },
    { id: 'admin', label: t('role_admin'), description: t('role_admin_desc'), Icon: ShieldCheck },
  ];

  const renderScreen = () => {
    switch (screen) {
      case 'wf01':
        return (
          <RoleSelectionScreen
            lang={lang}
            onChangeLang={setLang}
            onSelectRole={handleSelectRole}
            onOpenOrgVerify={() => setScreen('wf01b')}
          />
        );
      case 'wf01b':
        return (
          <OrgVerificationScreen
            onBack={() => setScreen('wf01')}
            onComplete={() => {
              setRole('recipient');
              setScreen('wf07');
            }}
          />
        );
      case 'wf02':
        return (
          <DonorDashboardScreen
            donation={donation}
            allocationOpen={allocationOpen}
            onNavigate={(s) => setScreen(s)}
            onCreateNew={() => setScreen('wf03')}
          />
        );
      case 'wf03':
        return (
          <CreateDonationScreen
            donation={donation}
            onUpdateDonation={setDonation}
            onBack={() => setScreen('wf02')}
            onContinue={() => setScreen('wf04')}
          />
        );
      case 'wf04':
        return (
          <FoodSafetyReviewScreen
            donation={donation}
            onUpdateDonation={setDonation}
            onEdit={() => setScreen('wf03')}
            onContinue={() => setScreen('wf05')}
          />
        );
      case 'wf05':
        return (
          <SmartMatchingScreen
            donation={donation}
            onBack={() => setScreen('wf04')}
            onContinue={() => setScreen('wf06')}
          />
        );
      case 'wf06':
        return (
          <AllocationModeScreen
            donation={donation}
            onBack={() => setScreen('wf05')}
            onOpenWindow={(mode, hrs) => {
              setAllocationOpen(true);
              setRole('recipient');
              setScreen('wf07');
              notify(`Request window opened (${mode}, ${hrs}h). Switched to Recipient view.`);
            }}
          />
        );
      case 'wf07':
        return (
          <RecipientDashboardScreen
            donation={donation}
            isHousehold={role === 'household'}
            onOpenRequest={() => setScreen('wf08')}
            onOpenResult={() => setScreen('wf09')}
          />
        );
      case 'wf08':
        return (
          <RecipientRequestFormScreen
            donation={donation}
            isHousehold={role === 'household'}
            onBack={() => setScreen('wf07')}
            onSubmitRequest={(qty) => {
              setRequestedQty(qty);
              setScreen('wf09');
              notify(`Request for ${qty} ${donation.unit} submitted.`);
            }}
          />
        );
      case 'wf09':
        return (
          <AllocationResultScreen
            donation={donation}
            requestedQty={requestedQty}
            onConfirmWindow={() => setScreen('wf10')}
            onChooseDelivery={() => setScreen('wf10')}
          />
        );
      case 'wf10':
        return (
          <DeliveryMethodScreen
            donation={donation}
            onBack={() => setScreen('wf09')}
            onConfirmMethod={(method) => {
              setRole('volunteer');
              setScreen('wf11');
              notify(`Delivery method (${method}) confirmed. Switched to Volunteer view.`);
            }}
          />
        );
      case 'wf11':
        return (
          <VolunteerDashboardScreen
            missions={missions}
            verifiedCount={volunteerVerifiedCount}
            onSelectMission={(id) => {
              setSelectedMissionId(id);
              setScreen('wf12');
            }}
          />
        );
      case 'wf12':
        return (
          <MissionDetailsScreen
            mission={selectedMission}
            onBack={() => setScreen('wf11')}
            onAccept={() => {
              setMissions((prev) =>
                prev.map((m) => (m.id === selectedMission.id ? { ...m, status: 'ACCEPTED' } : m))
              );
              notify(`Mission #${selectedMission.id} accepted! Exact address unlocked.`);
            }}
            onDecline={() => {
              setScreen('wf11');
              notify('Mission declined without penalty.');
            }}
            onProceedPickup={() => setScreen('wf13')}
          />
        );
      case 'wf13':
        return (
          <PickupVerificationScreen
            mission={selectedMission}
            onBack={() => setScreen('wf12')}
            onConfirmPickup={(qty) => {
              setPickedUpQty(qty);
              setMissions((prev) =>
                prev.map((m) => (m.id === selectedMission.id ? { ...m, status: 'PICKED_UP' } : m))
              );
              setScreen('wf14');
              notify(`Pickup verified (${qty} units). Status: PICKED_UP.`);
            }}
          />
        );
      case 'wf14':
        return (
          <DeliveryVerificationScreen
            mission={selectedMission}
            pickedUpQty={pickedUpQty}
            onBack={() => setScreen('wf13')}
            onConfirmDelivery={(qty, reason) => {
              const newStatus = reason ? 'PARTIALLY_DELIVERED' : 'DELIVERED_VERIFIED';
              setMissions((prev) =>
                prev.map((m) => (m.id === selectedMission.id ? { ...m, status: newStatus } : m))
              );
              setVerifiedDeliveryBonus(qty);
              setVolunteerVerifiedCount((c) => c + 1);
              setVolunteerBonusPts((p) => p + selectedMission.rewardPts);
              setScreen('wf15');
              notify(`Delivery verified (${qty} units). Impact updated!`);
            }}
          />
        );
      case 'wf15':
        return <ImpactDashboardScreen verifiedDeliveryBonus={verifiedDeliveryBonus} />;
      case 'wf16a':
        return <GamificationScreen mode="donor" bonusPts={volunteerBonusPts} />;
      case 'wf16b':
        return <GamificationScreen mode="volunteer" bonusPts={volunteerBonusPts} />;
      case 'wf17':
        return (
          <AdminModerationScreen
            queues={adminQueues}
            onVerifyOrg={(orgId) => {
              setAdminQueues((q) => ({
                ...q,
                orgsToVerify: q.orgsToVerify.map((o) => (o.id === orgId ? { ...o, status: 'VERIFIED' } : o)),
                auditLog: [{ time: 'Just now', event: `${orgId} verified`, actor: 'Admin' }, ...q.auditLog],
              }));
              notify(`Organisation ${orgId} verified and logged.`);
            }}
            onTriggerRecall={() => {
              setAdminQueues((q) => ({
                ...q,
                auditLog: [{ time: 'Just now', event: 'D-117 RECALLED (staff)', actor: 'Admin' }, ...q.auditLog],
              }));
              notify('Recall triggered and logged in audit trail.');
            }}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-shell">
      <UtilityBar
        activeRole={role}
        onSelectRole={handleSelectRole}
        lang={lang}
        onChangeLang={setLang}
        lowData={lowData}
        onToggleLowData={() => setLowData((v) => !v)}
        onGoHome={() => setScreen('wf01')}
        onOpenJourneyMap={() => setShowJourneyMap(true)}
      />

      <div className="workspace-body">
        <aside className="desktop-sidebar" aria-label="Primary navigation">
          {screen === 'wf01' ? (
            <div className="sidebar-card workspace-picker">
              <div className="sidebar-section-title">{t('chooseWorkspace')}</div>
              <nav className="workspace-role-list">
                {workspaceRoles.map(({ id, label, description, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    className={`workspace-role-item ${role === id ? 'active' : ''}`}
                    onClick={() => handleSelectRole(id)}
                  >
                    <span className="workspace-role-icon"><Icon size={18} aria-hidden="true" /></span>
                    <span>
                      <strong>{label}</strong>
                      <small>{description}</small>
                    </span>
                  </button>
                ))}
              </nav>
            </div>
          ) : (
            <div className="sidebar-card">
              <div className="sidebar-section-title">{t('workspaceLabel')} · {t(`role_${role}`)}</div>
              <nav className="nav-list">
                {navItems.map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    type="button"
                    className={`nav-item ${screen === id ? 'active' : ''}`}
                    onClick={() => setScreen(id)}
                  >
                    <span className="nav-item-left">
                      <Icon size={17} aria-hidden="true" />
                      <span>{label}</span>
                    </span>
                    <span className="nav-wf-tag" aria-hidden="true" />
                  </button>
                ))}
              </nav>
            </div>
          )}

          {screen !== 'wf01' && (
            <div className="sidebar-card">
              <div className="sidebar-section-title">{t('quickJump')}</div>
              <button
                type="button"
                className="btn btn-secondary btn-sm btn-full"
                onClick={() => setShowJourneyMap(true)}
              >
                {t('journeyMap')}
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm btn-full"
                style={{ marginTop: 8 }}
                onClick={() => setScreen('wf01')}
              >
                {t('switchRole')}
              </button>
            </div>
          )}

          <div className="sidebar-account">
            <span className="sidebar-account-avatar">{role.charAt(0).toUpperCase()}</span>
            <span>
              <strong>{t(`role_${role}`)} {t('workspaceSuffix')}</strong>
              <small>{t('colomboNetwork')}</small>
            </span>
          </div>
        </aside>

        <main className="main-content">{renderScreen()}</main>
      </div>

      {screen !== 'wf01' && (
        <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
          {navItems.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              className={`mobile-nav-btn ${screen === id ? 'active' : ''}`}
              onClick={() => setScreen(id)}
            >
              <Icon size={19} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      )}

      {showJourneyMap && (
        <JourneyMapModal
          currentScreen={screen}
          onSelectScreen={(s, r) => {
            setRole(r);
            setScreen(s);
          }}
          onClose={() => setShowJourneyMap(false)}
        />
      )}

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            style={{ background: 'none', border: 'none', color: '#fff', padding: 4 }}
            aria-label="Dismiss notification"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
