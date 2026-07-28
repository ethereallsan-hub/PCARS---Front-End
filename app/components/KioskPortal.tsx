import React, { useState } from 'react';
import { 
  ArrowLeft, PhoneCall, QrCode, Receipt, 
  Printer, Clock, Microscope, Star, Send, 
  ChevronRight, Landmark, CreditCard, Ticket,
  User, CreditCard as CardIcon, Scan, ExternalLink,
  Smartphone
} from 'lucide-react';
import { Patient } from '../App';
import { toast } from 'sonner';

interface KioskPortalProps {
  patient: Patient;
  onUpdate: (patient: Patient) => void;
  onBack: () => void;
}

type KioskType = 'selection' | 'appointment' | 'billing' | 'lab';
type KioskStep = 'entry' | 'dashboard' | 'action';
type Language = 'English' | '日本語' | '한국어' | '中文';

const TRANSLATIONS: Record<Language, any> = {
  'English': {
    title: 'Self-Service Terminal',
    subtitle: 'Please select a kiosk type to begin your procedure',
    appointment: 'Appointment & Consultation',
    appointmentDesc: 'Check-in for your visit & get tickets',
    billing: 'Billing & Payments',
    billingDesc: 'Settle fees & print tax invoices',
    lab: 'Lab Tests & Others',
    labDesc: 'Lab queue & general hospital info',
    exit: 'Exit Kiosk Mode',
    assistance: 'CALL FOR ASSISTANCE',
    identity: 'Identity Verification',
    identityDesc: 'Please use one of the following methods to identify yourself',
    scanQr: 'Scan QR Code',
    scanQrDesc: 'Hold your mobile device under the scanner below',
    insertCard: 'Insert Medical Card',
    insertCardDesc: 'Insert your hospital ID card into the lighted slot below',
    backKiosks: 'Back to Kiosks',
    backId: 'Back to Identification',
    activeCons: 'Active Consultation',
    visitInfo: 'Visit Information',
    dept: 'Department',
    genMed: 'General Medicine',
    attending: 'Attending Physician',
    wait: 'Wait',
    room: 'Room',
    dispense: 'Dispense Ticket',
    dispensing: 'Dispensing...',
    reschedule: 'Reschedule',
    rescheduleDesc: 'Change your consultation time for another day',
    stmtBalance: 'Statement Balance',
    totalOut: 'Total Outstanding',
    billSumm: 'Bill Summary',
    printInv: 'Print Invoice',
    quickPay: 'Quick Pay',
    labHub: 'Laboratory Hub',
    labStatus: 'Your Lab Status',
    orderedTests: 'Ordered Tests',
    printLab: 'Print Lab Ticket',
    paypay: 'PayPay (Wallet)',
    iccard: 'IC Card (Suica/Pasmo)',
    lowAmtMsg: 'Available for amounts under ¥5,000'
  },
  '日本語': {
    title: 'セルフサービス端末',
    subtitle: '手続きを開始するには、キオスクのタイプを選択してください',
    appointment: '予約・診察受付',
    appointmentDesc: 'チェックインと番号札の発行',
    billing: '会計・お支払い',
    billingDesc: '料金の精算と領収書の発行',
    lab: '検査・その他',
    labDesc: '検査待ち状況と病院案内',
    exit: 'キオスクモード終了',
    assistance: '係員を呼ぶ',
    identity: '本人確認',
    identityDesc: '以下のいずれかの方法で本人確認を行ってください',
    scanQr: 'QRコードをスキャン',
    scanQrDesc: 'モバイル端末を下のスキャナーにかざしてください',
    insertCard: '診察券を挿入',
    insertCardDesc: '診察券を下の光っているスロットに挿入してください',
    backKiosks: 'メニューに戻る',
    backId: '本人確認に戻る',
    activeCons: '現在の診察',
    visitInfo: '受診情報',
    dept: '診療科',
    genMed: '一般内科',
    attending: '担当医',
    wait: '待ち時間',
    room: '診察室',
    dispense: '受付票を発行',
    dispensing: '発行中...',
    reschedule: '予約変更',
    rescheduleDesc: '別の日に予約を変更する',
    stmtBalance: 'お支払い合計',
    totalOut: '未精算金額',
    billSumm: '請求内訳',
    printInv: '領収書印刷',
    quickPay: 'クイック決済',
    labHub: '検査状況',
    labStatus: '検査ステータス',
    orderedTests: '検査項目',
    printLab: '検査票を発行',
    paypay: 'PayPay決済',
    iccard: '交通系ICカード',
    lowAmtMsg: '5,000円未満のお支払いで利用可能'
  },
  '한국어': {
    title: '셀프 서비스 터미널',
    subtitle: '절차를 시작하려면 키오스크 유형을 선택하십시오',
    appointment: '예약 및 진료 접수',
    appointmentDesc: '방문 체크인 및 번호표 발권',
    billing: '수납 및 결제',
    billingDesc: '수수료 정산 및 세금 계산서 출력',
    lab: '검사 및 기타',
    labDesc: '검사 대기열 및 일반 병원 정보',
    exit: '키오스크 모드 종료',
    assistance: '도움 요청',
    identity: '본인 확인',
    identityDesc: '다음 방법 중 하나를 사용하여 본인을 확인하십시오',
    scanQr: 'QR 코드 스캔',
    scanQrDesc: '모바일 장치를 아래 스캐너에 대십시오',
    insertCard: '진료카드 삽입',
    insertCardDesc: '진료카드를 아래의 조명이 있는 슬롯에 삽입하십시오',
    backKiosks: '키오스크 목록으로',
    backId: '본인 확인으로 돌아가기',
    activeCons: '진행 중인 진료',
    visitInfo: '방문 정보',
    dept: '진료과',
    genMed: '일반 내과',
    attending: '담당 의사',
    wait: '대기',
    room: '진료실',
    dispense: '번호표 발권',
    dispensing: '발권 중...',
    reschedule: '일정 변경',
    rescheduleDesc: '진료 시간을 다른 날로 변경',
    stmtBalance: '결제 금액',
    totalOut: '미납 금액',
    billSumm: '청구 내역',
    printInv: '영수증 출력',
    quickPay: '간편 결제',
    labHub: '검사 허브',
    labStatus: '검사 상태',
    orderedTests: '주문된 검사',
    printLab: '검사표 출력',
    paypay: '페이페이(PayPay)',
    iccard: 'IC 카드 (교통카드)',
    lowAmtMsg: '5,000엔 미만 금액 결제 가능'
  },
  '中文': {
    title: '自助服务终端',
    subtitle: '请选择自助机类型以开始您的流程',
    appointment: '预约与就诊登记',
    appointmentDesc: '办理签到并获取号牌',
    billing: '账单与缴费',
    billingDesc: '结算费用并打印发票',
    lab: '化验检查与其他',
    labDesc: '检查队列与医院综合信息',
    exit: '退出自助模式',
    assistance: '呼叫协助',
    identity: '身份验证',
    identityDesc: '请使用以下方法之一进行身份验证',
    scanQr: '扫描二维码',
    scanQrDesc: '请将移动设备放在下方的扫描口',
    insertCard: '插入就诊卡',
    insertCardDesc: '请将您的就诊卡插入下方发光的插槽',
    backKiosks: '返回菜单',
    backId: '返回身份验证',
    activeCons: '当前就诊',
    visitInfo: '就诊信息',
    dept: '科室',
    genMed: '普通内科',
    attending: '主治医生',
    wait: '等待',
    room: '诊室',
    dispense: '打印号牌',
    dispensing: '正在打印...',
    reschedule: '重新预约',
    rescheduleDesc: '将您的就诊时间更改为其他日期',
    stmtBalance: '账单余额',
    totalOut: '未缴总额',
    billSumm: '账单明细',
    printInv: '打印发票',
    quickPay: '快速缴费',
    labHub: '化验中心',
    labStatus: '您的化验状态',
    orderedTests: '已开检查',
    printLab: '打印检查单',
    paypay: '支付宝/PayPay',
    iccard: 'IC卡 (交通卡)',
    lowAmtMsg: '仅限5,000日元以下金额'
  }
};

export function KioskPortal({ patient, onUpdate, onBack }: KioskPortalProps) {
  const [activeKiosk, setActiveKiosk] = useState<KioskType>('selection');
  const [step, setStep] = useState<KioskStep>('entry');
  const [lang, setLang] = useState<Language>('English');
  const [isDispensing, setIsDispensing] = useState(false);

  const t = TRANSLATIONS[lang];

  const totalBalance = 12850;
  const lineItems = [
    { id: 'cons', label: lang === '日本語' ? '診察料' : 'Consultation Fee', amount: 3500 },
    { id: 'lab', label: lang === '日本語' ? '検査料' : 'Laboratory Tests', amount: 3000 },
    { id: 'pharm', label: lang === '日本語' ? '薬剤料' : 'Pharmacy Medications', amount: 6350 },
  ];

  const [selectedItemId, setSelectedItemId] = useState<string | 'all'>('all');
  
  const currentAmount = selectedItemId === 'all' 
    ? totalBalance 
    : lineItems.find(i => i.id === selectedItemId)?.amount || 0;

  const canUseMicroPay = currentAmount < 5000;

  const handleAssistance = () => {
    toast.info("Assistance Called", {
      description: "A staff member has been alerted and is heading to this kiosk.",
    });
  };

  const handleCheckIn = (method: 'qr' | 'card') => {
    toast.success(`${method === 'qr' ? 'QR Scanned' : 'Medical Card Read'} Successfully`, {
      description: `Welcome, ${patient.name}. Opening your visit portal.`
    });
    setStep('dashboard');
  };

  const handleDispenseTicket = () => {
    setIsDispensing(true);
    setTimeout(() => {
      setIsDispensing(false);
      toast.success("Ticket Dispensed", {
        description: "Please take your appointment slip from the printer slot."
      });
    }, 2000);
  };

  const renderLanguageSelector = () => (
    <div className="flex items-center justify-between bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-slate-100 shadow-xl mb-8">
      <div className="flex gap-2">
        {(['English', '日本語', '한국어', '中文'] as Language[]).map((l) => (
          <button
            key={l}
            onClick={() => setLang(l)}
            className={`px-5 py-2.5 rounded-xl text-xs font-black transition-all ${lang === l ? 'bg-slate-900 text-white scale-105 shadow-lg' : 'hover:bg-slate-100 text-slate-500'}`}
          >
            {l}
          </button>
        ))}
      </div>
      <button 
        onClick={handleAssistance}
        className="flex items-center gap-2 bg-[#F9B200] text-white px-6 py-3 rounded-xl text-xs font-black shadow-lg shadow-[#F9B200]/30 hover:scale-105 transition-transform active:scale-95"
      >
        <PhoneCall size={16} />
        {t.assistance}
      </button>
    </div>
  );

  // 1. SELECTION SCREEN
  if (activeKiosk === 'selection') {
    return (
      <div className="max-w-5xl mx-auto py-12 px-6">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 font-black text-xs uppercase tracking-[0.2em] hover:text-slate-900 transition-colors mb-10">
          <ArrowLeft size={14} />
          {t.exit}
        </button>
        
        {renderLanguageSelector()}

        <div className="text-center mb-16 space-y-4">
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter uppercase italic">{t.title}</h1>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <KioskCard 
            icon={<Landmark size={48} />}
            title={t.appointment}
            desc={t.appointmentDesc}
            onClick={() => setActiveKiosk('appointment')}
            color="bg-white border-2 border-slate-100"
            accent="#9DC3D1"
          />
          <KioskCard 
            icon={<CreditCard size={48} />}
            title={t.billing}
            desc={t.billingDesc}
            onClick={() => setActiveKiosk('billing')}
            color="bg-white border-2 border-slate-100"
            accent="#F9B200"
          />
          <KioskCard 
            icon={<Microscope size={48} />}
            title={t.lab}
            desc={t.labDesc}
            onClick={() => setActiveKiosk('lab')}
            color="bg-white border-2 border-slate-100"
            accent="#B9D9E3"
          />
        </div>
      </div>
    );
  }

  // 2. ENTRY / CHECK-IN SCREEN
  if (step === 'entry') {
    return (
      <div className="max-w-4xl mx-auto py-12 px-6">
        <div className="flex items-center justify-between mb-8">
          <button onClick={() => setActiveKiosk('selection')} className="flex items-center gap-2 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-slate-900">
            <ArrowLeft size={14} /> {t.backKiosks}
          </button>
          <div className="text-right">
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest leading-none mb-1">Station Type</p>
            <p className="text-sm font-black text-slate-900 uppercase tracking-widest">
              {activeKiosk === 'appointment' ? t.appointment : activeKiosk === 'billing' ? t.billing : t.lab}
            </p>
          </div>
        </div>

        {renderLanguageSelector()}

        <div className="bg-white rounded-[2.5rem] border-4 border-slate-900 shadow-2xl overflow-hidden p-12">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">{t.identity}</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">{t.identityDesc}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* QR Scanner Section */}
            <button 
              onClick={() => handleCheckIn('qr')}
              className="bg-slate-50 rounded-3xl p-10 flex flex-col items-center text-center gap-6 group hover:bg-slate-100 transition-all border-2 border-transparent hover:border-slate-900"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[#9DC3D1]/20 rounded-2xl blur-xl group-hover:scale-110 transition-transform"></div>
                <div className="relative bg-white p-6 rounded-2xl shadow-lg border border-slate-200">
                  <QrCode size={80} className="text-slate-900 opacity-40" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-1 bg-[#9DC3D1] animate-[scan_2s_ease-in-out_infinite] shadow-[0_0_10px_#9DC3D1]"></div>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-black text-slate-900 uppercase">{t.scanQr}</h3>
                <p className="text-xs font-bold text-slate-400 max-w-[180px]">{t.scanQrDesc}</p>
              </div>
            </button>

            {/* Medical Card Section */}
            <button 
              onClick={() => handleCheckIn('card')}
              className="bg-slate-50 rounded-3xl p-10 flex flex-col items-center text-center gap-6 group hover:bg-slate-100 transition-all border-2 border-transparent hover:border-slate-900"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-[#F9B200]/10 rounded-2xl blur-xl group-hover:scale-110 transition-transform"></div>
                <div className="relative bg-white w-32 h-24 rounded-2xl shadow-lg border-2 border-slate-200 flex flex-col items-center justify-center gap-2 overflow-hidden">
                   <div className="w-full h-6 bg-slate-900 absolute top-4 opacity-5"></div>
                   <CardIcon size={40} className="text-slate-400" />
                   <div className="w-12 h-1 bg-slate-200 rounded-full"></div>
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-40 h-2 bg-slate-900 rounded-full shadow-lg"></div>
              </div>
              <div className="space-y-2 mt-4">
                <h3 className="text-xl font-black text-slate-900 uppercase">{t.insertCard}</h3>
                <p className="text-xs font-bold text-slate-400 max-w-[180px]">{t.insertCardDesc}</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. DASHBOARD / ACTION SCREEN
  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <div className="flex items-center justify-between mb-8">
        <button 
          onClick={() => { setStep('entry'); }} 
          className="flex items-center gap-2 text-slate-400 font-black text-xs uppercase tracking-widest hover:text-slate-900"
        >
          <ArrowLeft size={14} /> {t.backId}
        </button>
        <div className="flex items-center gap-4 bg-white px-5 py-2.5 rounded-2xl border border-slate-200 shadow-sm">
           <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-sm">{patient.token}</div>
           <div className="text-left">
             <p className="text-[10px] font-black text-slate-400 uppercase leading-none mb-1">Identified As</p>
             <p className="text-sm font-black text-slate-900">{patient.name}</p>
           </div>
        </div>
      </div>

      {renderLanguageSelector()}

      <div className="bg-white rounded-[2.5rem] border-4 border-slate-900 shadow-2xl overflow-hidden min-h-[500px]">
        {/* APPOINTMENT KIOSK CONTENT */}
        {activeKiosk === 'appointment' && (
          <div className="p-12 space-y-10">
            <div className="flex justify-between items-start">
              <div className="space-y-4">
                <span className="bg-[#9DC3D1] text-white px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest">{t.activeCons}</span>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">{t.visitInfo}</h2>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{t.dept}</p>
                <p className="text-lg font-black text-slate-900">{t.genMed}</p>
              </div>
            </div>

            <div className="bg-slate-50 rounded-3xl p-10 border border-slate-100 flex items-center gap-8">
              <div className="w-24 h-24 rounded-3xl bg-white shadow-xl flex items-center justify-center border-2 border-slate-100">
                <User size={48} className="text-[#9DC3D1]" />
              </div>
              <div className="space-y-2">
                <p className="text-xs font-black text-[#9DC3D1] uppercase tracking-widest">{t.attending}</p>
                <h3 className="text-3xl font-black text-slate-900">Dr. Deropp Kurashima</h3>
                <div className="flex items-center gap-4 pt-2">
                  <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-sm">
                    <Clock size={14} className="text-slate-400" />
                    <span className="text-xs font-black text-slate-700 uppercase">{t.wait}: 12m</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-slate-200 shadow-sm">
                    <Landmark size={14} className="text-slate-400" />
                    <span className="text-xs font-black text-slate-700 uppercase">{t.room}: 302</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <button 
                onClick={handleDispenseTicket}
                disabled={isDispensing}
                className="bg-slate-900 text-white p-10 rounded-[2rem] flex flex-col items-center text-center gap-6 group hover:scale-[1.02] transition-all shadow-2xl relative overflow-hidden"
              >
                {isDispensing ? (
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
                    <p className="text-xl font-black uppercase italic">{t.dispensing}</p>
                  </div>
                ) : (
                  <>
                    <div className="w-20 h-20 bg-[#F9B200] rounded-3xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                      <Ticket size={40} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-black uppercase italic leading-none">{t.dispense}</h3>
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-widest">Print appointment slip</p>
                    </div>
                  </>
                )}
              </button>

              <div className="bg-[#B9D9E3]/10 border-2 border-dashed border-[#B9D9E3] rounded-[2rem] p-10 flex flex-col items-center justify-center text-center gap-4">
                <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-[#9DC3D1] shadow-sm">
                  <ExternalLink size={24} />
                </div>
                <div className="space-y-1">
                  <p className="text-lg font-black text-slate-900 uppercase">{t.reschedule}</p>
                  <p className="text-xs font-bold text-slate-400 max-w-[150px]">{t.rescheduleDesc}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BILLING KIOSK CONTENT */}
        {activeKiosk === 'billing' && (
          <div className="p-12 space-y-10">
            <div className="flex justify-between items-start">
              <div className="space-y-4">
                <span className="bg-[#F9B200] text-white px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest">Payment Terminal</span>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">{t.stmtBalance}</h2>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center px-2">
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">{t.billSumm}</h3>
                <button 
                  onClick={() => setSelectedItemId('all')}
                  className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border transition-all ${selectedItemId === 'all' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-400 border-slate-200'}`}
                >
                  Pay All
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {lineItems.map(item => (
                  <button 
                    key={item.id}
                    onClick={() => setSelectedItemId(item.id)}
                    className={`flex items-center justify-between p-5 rounded-2xl border transition-all ${selectedItemId === item.id ? 'bg-[#9DC3D1]/10 border-[#9DC3D1] shadow-md ring-2 ring-[#9DC3D1]/20' : 'bg-white border-slate-100 shadow-sm hover:border-slate-300'}`}
                  >
                    <span className="text-sm font-black text-slate-600 uppercase tracking-widest">{item.label}</span>
                    <span className="text-lg font-black text-slate-900 tracking-tighter">¥{item.amount.toLocaleString()}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-50 px-8 py-5 rounded-3xl border border-slate-100 flex justify-between items-center shadow-inner">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Selected Amount</p>
                <p className="text-4xl font-black text-slate-900 tracking-tighter italic">¥{currentAmount.toLocaleString()}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button 
                  onClick={() => toast.success("Invoice Printed")}
                  className="bg-white border-2 border-slate-100 p-8 rounded-[2rem] flex flex-col items-center text-center gap-4 hover:bg-slate-50 transition-all shadow-lg group"
                >
                  <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center text-slate-400">
                    <Printer size={32} />
                  </div>
                  <div>
                    <h4 className="text-xl font-black uppercase tracking-tight">{t.printInv}</h4>
                  </div>
                </button>

                <button 
                  onClick={() => toast.success("Credit Card Processed")}
                  className="bg-slate-900 text-white p-8 rounded-[2rem] flex flex-col items-center text-center gap-4 hover:scale-[1.02] transition-all shadow-2xl relative overflow-hidden group"
                >
                  <div className="w-16 h-16 bg-[#F9B200] rounded-3xl flex items-center justify-center text-white relative z-10">
                    <CreditCard size={32} />
                  </div>
                  <div className="relative z-10">
                    <h4 className="text-xl font-black uppercase italic tracking-tight leading-none mb-1">{t.quickPay}</h4>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Credit / Debit</p>
                  </div>
                </button>
              </div>

              {/* Advanced Payment Options */}
              <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-200">
                <div className="flex items-center justify-between mb-4 px-2">
                  <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Micro-Payments</h4>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${canUseMicroPay ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'}`}>
                    {t.lowAmtMsg}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    disabled={!canUseMicroPay}
                    onClick={() => toast.success("PayPay Payment Initiated")}
                    className={`p-4 rounded-2xl flex items-center justify-center gap-3 font-black text-sm uppercase transition-all ${canUseMicroPay ? 'bg-[#ff0033] text-white hover:scale-[1.02] shadow-lg' : 'bg-slate-100 text-slate-300 cursor-not-allowed grayscale'}`}
                  >
                    <Smartphone size={18} />
                    {t.paypay}
                  </button>
                  <button 
                    disabled={!canUseMicroPay}
                    onClick={() => toast.success("IC Card Ready - Please tap reader")}
                    className={`p-4 rounded-2xl flex items-center justify-center gap-3 font-black text-sm uppercase transition-all ${canUseMicroPay ? 'bg-[#00a1e4] text-white hover:scale-[1.02] shadow-lg' : 'bg-slate-100 text-slate-300 cursor-not-allowed grayscale'}`}
                  >
                    <CardIcon size={18} />
                    {t.iccard}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LAB KIOSK CONTENT */}
        {activeKiosk === 'lab' && (
          <div className="p-12 space-y-10">
            <div className="flex justify-between items-start">
              <div className="space-y-4">
                <span className="bg-[#B9D9E3] text-slate-600 px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest">{t.labHub}</span>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight">{t.labStatus}</h2>
              </div>
              <div className="bg-[#B9D9E3]/20 px-6 py-3 rounded-2xl text-slate-600 flex items-center gap-3 border border-[#B9D9E3]/40">
                <Clock size={20} className="animate-pulse" />
                <span className="text-xl font-black tracking-tight">{t.wait}: 18m</span>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest px-2">{t.orderedTests}</h3>
              <div className="space-y-3">
                {patient.tests.map((test, idx) => (
                  <div key={idx} className="bg-slate-50 border border-slate-100 p-6 rounded-3xl flex items-center justify-between">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center border border-slate-200">
                        <Microscope size={24} className="text-[#9DC3D1]" />
                      </div>
                      <div>
                        <span className="text-xl font-black text-slate-900 tracking-tight">{test}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={() => toast.success("Lab Slip Printed")}
              className="w-full bg-slate-900 text-white py-8 rounded-[2rem] flex items-center justify-center gap-6 shadow-2xl hover:scale-[1.02] transition-all"
            >
              <Printer size={28} />
              <div className="text-left">
                <p className="text-2xl font-black uppercase italic italic leading-none mb-1">{t.printLab}</p>
              </div>
              <ChevronRight size={32} className="text-[#9DC3D1] ml-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function KioskCard({ icon, title, desc, onClick, color, accent }: any) {
  return (
    <button 
      onClick={onClick}
      className={`${color} p-12 rounded-[2.5rem] text-center flex flex-col items-center gap-8 group hover:scale-[1.05] hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 relative overflow-hidden`}
    >
      <div 
        className="w-24 h-24 rounded-[2rem] flex items-center justify-center transition-all group-hover:scale-110 group-hover:shadow-lg"
        style={{ backgroundColor: `${accent}20`, color: accent }}
      >
        {icon}
      </div>
      <div className="space-y-3">
        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter leading-tight italic">{title}</h3>
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-relaxed max-w-[180px]">{desc}</p>
      </div>
      <div 
        className="absolute bottom-0 left-0 w-full h-2 transform translate-y-1 group-hover:translate-y-0 transition-transform duration-300"
        style={{ backgroundColor: accent }}
      ></div>
    </button>
  );
}

function SummaryRow({ label, amount }: { label: string, amount: string }) {
  return (
    <div className="flex items-center justify-between p-5 bg-white border border-slate-100 rounded-2xl shadow-sm">
      <span className="text-sm font-black text-slate-600 uppercase tracking-widest">{label}</span>
      <span className="text-lg font-black text-slate-900 tracking-tighter">{amount}</span>
    </div>
  );
}
