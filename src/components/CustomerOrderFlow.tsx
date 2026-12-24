import { useMemo, useRef, useState, type ChangeEvent, type DragEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, CheckCircle2, Clock3, FileText, MessageCircle,
  ShieldCheck, Trash2, UploadCloud, X,
} from 'lucide-react';
import pdfWorkerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';
import { orderServices, type ServiceId } from '../data/digitalServices';
import { siteConfig, whatsappLink } from '../data/site';

interface CustomerOrderFlowProps {
  selectedServiceId: ServiceId;
  onServiceChange: (serviceId: ServiceId) => void;
}

type OrderType = 'document' | 'mini-xerox';
type PrintColour = 'bw' | 'colour' | 'mixed';
type Binding = 'none' | 'spiral' | 'thermal';

const maxFileSize = 50 * 1024 * 1024;
const allowedFileName = /\.(pdf|doc|docx|ppt|pptx|xls|xlsx|jpe?g|png|heic|heif)$/i;
const allowedImageName = /\.(jpe?g|png|heic|heif)$/i;
const formatPrice = (amount: number) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

function isShopOpen(): boolean {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const weekday = parts.find((part) => part.type === 'weekday')?.value;
  const hour = Number(parts.find((part) => part.type === 'hour')?.value ?? -1);
  return weekday !== 'Sun' && hour >= 9 && hour < 19;
}

export function CustomerOrderFlow({ selectedServiceId, onServiceChange }: CustomerOrderFlowProps) {
  const [step, setStep] = useState(1);
  const [orderType, setOrderType] = useState<OrderType>('document');
  const [quantity, setQuantity] = useState('1');
  const [imagesPerSheet, setImagesPerSheet] = useState('2');
  const [pagesInFile, setPagesInFile] = useState<number | null>(null);
  const [pageCountError, setPageCountError] = useState('');
  const pageReadId = useRef(0);
  const [printColour, setPrintColour] = useState<PrintColour>('bw');
  const [paperSize, setPaperSize] = useState('A4');
  const [sides, setSides] = useState<'single' | 'double'>('single');
  const [binding, setBinding] = useState<Binding>('none');
  const [lamination, setLamination] = useState(false);
  const [projectFolder, setProjectFolder] = useState(false);
  const [urgent, setUrgent] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [fileError, setFileError] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [collection, setCollection] = useState('Collect from the service centre');
  const [notes, setNotes] = useState('');
  const [reviewOpen, setReviewOpen] = useState(false);
  const [handoffStarted, setHandoffStarted] = useState(false);
  const [shareError, setShareError] = useState('');
  const [formError, setFormError] = useState('');

  const selectedService = orderServices.find((service) => service.id === selectedServiceId) ?? orderServices[0];
  const count = Math.max(1, Math.min(10000, Number.parseInt(quantity, 10) || 1));
  const imageCopies = files.filter((file) => allowedImageName.test(file.name)).length * count;
  const imagesPerSheetCount = Number(imagesPerSheet);
  const miniXeroxSheets = Math.ceil(imageCopies / imagesPerSheetCount);
  const billableUnits = selectedServiceId === 'printing' && orderType === 'mini-xerox'
    ? miniXeroxSheets
    : pagesInFile === null ? count : pagesInFile * count;
  const estimate = useMemo(() => {
    if (selectedServiceId === 'printing' && orderType === 'document' && pagesInFile === null) return null;
    let rate: number | null = null;
    if (selectedServiceId === 'printing' && orderType === 'mini-xerox' && printColour === 'bw') {
      rate = 5;
    } else if (selectedServiceId === 'printing' && orderType === 'document' && printColour !== 'mixed') {
      rate = (printColour === 'bw' ? 2 : 5) * (paperSize === 'A3' ? 5 : 1);
    } else if (selectedServiceId === 'scanning') rate = 5;
    else if (selectedServiceId === 'lamination') rate = 40;
    else if (selectedServiceId === 'spiral-binding') rate = 20;

    if (rate === null) return null;
    const base = rate * billableUnits;
    const discount = selectedServiceId === 'printing' && orderType === 'document' && billableUnits >= 100
      ? Math.round(base * 0.1)
      : 0;
    const extras = selectedServiceId === 'printing'
      ? (binding === 'spiral' ? 20 * count : binding === 'thermal' ? 15 * count : 0)
        + (lamination ? 40 * count : 0)
        + (projectFolder ? 10 * count : 0)
        + (urgent ? 20 : 0)
      : urgent ? 20 : 0;
    return base - discount + extras;
  }, [billableUnits, binding, count, lamination, orderType, pagesInFile, paperSize, printColour, projectFolder, selectedServiceId, urgent]);

  const processFiles = async (selected: File[], resetInput?: HTMLInputElement) => {
    setFileError('');
    setFormError('');
    setPageCountError('');
    setPagesInFile(null);
    const currentRead = ++pageReadId.current;
    if (selected.length > 5) {
      setFiles([]);
      setFileError('Choose up to five files per request.');
      if (resetInput) resetInput.value = '';
      return;
    }

    const invalid = selected.find((file) => {
      const allowed = selectedServiceId === 'printing' && orderType === 'mini-xerox'
        ? allowedImageName.test(file.name)
        : allowedFileName.test(file.name);
      return !allowed || file.size > maxFileSize;
    });
    if (invalid) {
      setFiles([]);
      setFileError(invalid.size > maxFileSize
        ? `${invalid.name} is larger than the 50 MB per-file limit.`
        : selectedServiceId === 'printing' && orderType === 'mini-xerox'
          ? `${invalid.name} is not a supported photo. Mini Xerox accepts JPG, PNG and HEIC images.`
          : `${invalid.name} is not a supported file type.`);
      if (resetInput) resetInput.value = '';
      return;
    }

    setFiles(selected);
    if (selectedServiceId !== 'printing' || orderType === 'mini-xerox') return;
    const pdfFiles = selected.filter((file) => /\.pdf$/i.test(file.name));
    const imagePages = selected.filter((file) => allowedImageName.test(file.name)).length;
    if (!pdfFiles.length) {
      if (imagePages > 0 && imagePages === selected.length) setPagesInFile(imagePages);
      return;
    }

    try {
      const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
      pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
      const pageCounts = await Promise.all(pdfFiles.map(async (file) => {
        const document = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
        return document.numPages;
      }));
      if (currentRead === pageReadId.current) {
        setPagesInFile(pageCounts.reduce((sum, pages) => sum + pages, imagePages));
      }
    } catch {
      if (currentRead === pageReadId.current) {
        setPageCountError('We could not read the PDF page count. We will confirm the pages with you on WhatsApp.');
      }
    }
  };

  const selectFiles = (event: ChangeEvent<HTMLInputElement>) => {
    void processFiles(Array.from(event.target.files ?? []), event.target);
  };

  const dropFiles = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    void processFiles(Array.from(event.dataTransfer.files));
  };

  const showReview = () => {
    setFormError('');
    if (customerName.trim().length < 2) {
      setFormError('Please enter your name before reviewing the request.');
      return;
    }
    const digitsOnlyPhone = phone.replace(/\D/g, '');
    if (digitsOnlyPhone.length < 10 || digitsOnlyPhone.length > 13) {
      setFormError('Enter a valid phone number with 10 to 13 digits.');
      return;
    }
    setReviewOpen(true);
  };

  const buildWhatsAppMessage = (filesIncluded = false) => [
    'Hello VidyaHelp, I would like to request this Digital Service Centre service.',
    '',
    `Service: ${selectedService.title}`,
    `Order type: ${selectedServiceId === 'printing' ? orderType === 'document' ? 'Document Print' : 'Mini Xerox (Photos)' : 'Service request'}`,
    `Name: ${customerName.trim()}`,
    `Phone: ${phone.trim()}`,
    `Collection: ${collection}`,
    `Quantity: ${count}`,
    selectedServiceId === 'printing'
      ? orderType === 'mini-xerox'
        ? `Photos: ${imageCopies}; ${imagesPerSheetCount} per sheet; ${miniXeroxSheets} physical sheet(s)`
        : `Pages: ${pagesInFile ?? 'Please confirm'}`
      : '',
    selectedServiceId === 'printing' ? `Print: ${printColour === 'bw' ? 'Black & white' : printColour === 'colour' ? 'Colour' : 'Mixed'}` : '',
    selectedServiceId === 'printing' ? `Paper: ${paperSize}; ${sides === 'single' ? 'Single-sided' : 'Double-sided'}` : '',
    selectedServiceId === 'printing' ? `Binding: ${binding === 'none' ? 'None' : binding}` : '',
    selectedServiceId === 'printing' ? `Lamination: ${lamination ? 'Yes' : 'No'}` : '',
    selectedServiceId === 'printing' ? `Project folder: ${projectFolder ? 'Yes' : 'No'}` : '',
    selectedServiceId === 'printing' ? `Urgent priority: ${urgent ? 'Yes' : 'No'}` : '',
    `Estimate: ${estimate === null ? 'Quote required' : formatPrice(estimate)}`,
    notes.trim() ? `Notes: ${notes.trim()}` : '',
    files.length ? `${filesIncluded ? 'Files attached' : 'Files to attach (not attached yet)'}: ${files.map((file) => file.name).join(', ')}` : '',
    '',
    filesIncluded
      ? 'Please confirm the final price and payment method before processing.'
      : 'I will attach the files manually in WhatsApp. Please confirm the final price and payment method before processing.',
  ].filter(Boolean).join('\n');

  const canShareFiles = typeof navigator !== 'undefined'
    && typeof navigator.share === 'function'
    && typeof navigator.canShare === 'function'
    && files.length > 0
    && navigator.canShare({ files });

  const shareOrderFiles = async () => {
    setShareError('');
    try {
      await navigator.share({
        title: 'VidyaHelp print order',
        text: buildWhatsAppMessage(true),
        files,
      });
      setReviewOpen(false);
      setHandoffStarted(true);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setShareError('Could not share the selected files. Use Open WhatsApp and attach them in the chat.');
    }
  };

  const canContinue = step === 1 ? files.length > 0 : true;

  return (
    <>
      {reviewOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/60 p-3 backdrop-blur-sm sm:p-4" role="dialog" aria-modal="true" aria-labelledby="confirm-order-title">
          <div className="w-full max-w-xl rounded-3xl bg-white p-4 shadow-lift sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-royal">Final review</p>
                <h2 id="confirm-order-title" className="mt-1 font-display text-xl font-semibold text-navy sm:text-2xl">Review your request</h2>
                <p className="mt-0.5 text-xs text-slate2/65">Check your details before sharing.</p>
              </div>
              <button type="button" aria-label="Close review" onClick={() => setReviewOpen(false)} className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-slate2/50 hover:bg-mist hover:text-navy"><X size={17} /></button>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 rounded-2xl border border-navy/10 bg-mist/50 p-3 sm:grid-cols-3">
              <div className="min-w-0"><span className="block text-[10px] text-slate2/60">Service</span><span className="block break-words text-xs font-semibold text-navy">{selectedService.title}{selectedServiceId === 'printing' ? ` · ${orderType === 'document' ? 'Document Print' : 'Mini Xerox'}` : ''}</span></div>
              <div className="min-w-0"><span className="block text-[10px] text-slate2/60">Selected files</span><span title={files.map((file) => file.name).join(', ')} className="block truncate text-xs font-medium text-navy">{files.map((file) => file.name).join(', ')}</span></div>
              <div className="min-w-0"><span className="block text-[10px] text-slate2/60">{selectedServiceId === 'printing' && orderType === 'mini-xerox' ? 'Photos & sheets' : selectedServiceId === 'printing' ? 'Pages × copies' : 'Quantity'}</span><span className="block text-xs font-medium text-navy">{selectedServiceId === 'printing' && orderType === 'mini-xerox' ? `${imageCopies} · ${imagesPerSheetCount}/sheet · ${miniXeroxSheets} sheet(s)` : selectedServiceId === 'printing' ? `${pagesInFile ?? 'To confirm'} × ${count}` : count}</span></div>
              {selectedServiceId === 'printing' && <div className="min-w-0"><span className="block text-[10px] text-slate2/60">Print</span><span className="block text-xs font-medium text-navy">{printColour === 'bw' ? 'Black & white' : printColour === 'colour' ? 'Colour' : 'Mixed'}</span></div>}
              {selectedServiceId === 'printing' && <div className="min-w-0"><span className="block text-[10px] text-slate2/60">Paper &amp; sides</span><span className="block text-xs font-medium text-navy">{paperSize} · {sides === 'single' ? 'Single-sided' : 'Double-sided'}</span></div>}
              <div className="min-w-0"><span className="block text-[10px] text-slate2/60">Name / phone</span><span className="block break-words text-xs font-medium text-navy">{customerName.trim()} · {phone.trim()}</span></div>
              <div className="min-w-0"><span className="block text-[10px] text-slate2/60">Collection</span><span className="block break-words text-xs font-medium text-navy">{collection}</span></div>
              {notes.trim() && <div className="min-w-0"><span className="block text-[10px] text-slate2/60">Notes</span><span title={notes.trim()} className="block truncate text-xs font-medium text-navy">{notes.trim()}</span></div>}
              <div className="min-w-0 border-t border-navy/10 pt-1"><span className="block text-[10px] font-semibold text-navy">Indicative estimate</span><span className="block font-display text-lg font-semibold text-royal">{estimate === null ? 'Quote required' : formatPrice(estimate)}</span></div>
            </div>
            <div className="mt-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-[11px] leading-snug text-amber-950">
              {canShareFiles
                ? 'Your device can share the actual selected files. Choose WhatsApp in the share menu, then press Send.'
                : 'WhatsApp links cannot attach files automatically. After it opens, use the paperclip / + button to select these files from your device, then send. Nothing is uploaded or paid on this website.'}
            </div>
            {shareError && <p className="mt-2 text-xs text-red-700" role="alert">{shareError}</p>}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setReviewOpen(false)} className="rounded-full border border-navy/15 px-3 py-2.5 text-xs font-semibold text-navy hover:bg-mist">Edit details</button>
              {canShareFiles
                ? <button type="button" onClick={() => { void shareOrderFiles(); }} className="btn-primary !px-3 !py-2.5 text-xs"><MessageCircle size={15} /> Share files &amp; request</button>
                : <a href={whatsappLink(buildWhatsAppMessage())} target="_blank" rel="noreferrer" onClick={() => setHandoffStarted(true)} className="btn-primary !px-3 !py-2.5 text-xs">
                    <MessageCircle size={15} /> Open WhatsApp
                  </a>}
            </div>
          </div>
        </div>
      )}

      <section id="order" className="scroll-mt-24 bg-gradient-to-b from-mist to-white py-16 sm:py-20">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal">WhatsApp order request</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">Build your service request</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate2/70 sm:text-base">Choose your files and options on this device, review the estimate, then send your request directly to our service team.</p>
          </div>

          {!isShopOpen() && (
            <div className="mx-auto mt-8 flex max-w-4xl items-start gap-3 rounded-2xl border border-indigo-200 bg-indigo-50 p-4 text-sm text-indigo-950">
              <Clock3 size={19} className="mt-0.5 shrink-0" />
              <div><p className="font-semibold">🌙 Shop is currently closed · Requests can still be sent 24/7.</p><p className="mt-1 leading-relaxed text-indigo-900/80">We will respond during business hours and confirm the final price and payment method before processing.</p></div>
            </div>
          )}

          <div className="mx-auto mt-8 grid max-w-6xl items-start gap-6 lg:grid-cols-[1.2fr_.8fr]">
            <form onSubmit={(event) => { event.preventDefault(); showReview(); }} className="card space-y-6 p-5 sm:p-8">
              <div className="grid grid-cols-3 gap-2" aria-label="Request steps">
                {['Choose files', 'Options', 'Contact & review'].map((label, index) => {
                  const number = index + 1;
                  const active = step === number;
                  const complete = step > number;
                  return <div key={label} className={`rounded-xl px-2 py-3 text-center text-xs font-semibold sm:text-sm ${active ? 'bg-navy text-white' : complete ? 'bg-emerald-50 text-emerald-800' : 'bg-mist text-slate2/55'}`}><span className="mr-1.5">{complete ? '✓' : number}</span>{label}</div>;
                })}
              </div>

              {step === 1 && (
                <div>
                  {selectedServiceId === 'printing' && <>
                    <div className="flex items-center gap-2"><UploadCloud size={19} className="text-royal" /><h3 className="font-display text-xl font-semibold text-navy">Choose your order type</h3></div>
                    <div className="mt-4 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2">
                      {([
                        ['document', 'Document Print', 'PDFs and office documents'],
                        ['mini-xerox', 'Mini Xerox (Photos)', 'Print multiple photo files'],
                      ] as const).map(([type, title, description]) => (
                        <button key={type} type="button" onClick={() => { setOrderType(type); setFiles([]); setPagesInFile(null); setPageCountError(''); setFileError(''); }} aria-pressed={orderType === type} className={`rounded-2xl border p-4 text-left transition ${orderType === type ? 'border-royal bg-royal/[0.05] ring-2 ring-royal/15' : 'border-navy/10 hover:border-royal/30'}`}>
                          <span className="block text-sm font-semibold text-navy">{title}</span>
                          <span className="mt-1 block text-xs text-slate2/60">{description}</span>
                        </button>
                      ))}
                    </div>
                  </>}
                  <div className="mt-6 flex items-center gap-2"><FileText size={18} className="text-royal" /><h3 className="font-display text-xl font-semibold text-navy">{selectedServiceId === 'printing' && orderType === 'mini-xerox' ? 'Select images for Mini Xerox' : 'Select files on your device'}</h3></div>
                  <p className="mt-2 text-sm text-slate2/65">{selectedServiceId === 'printing' && orderType === 'mini-xerox'
                    ? 'Select the images to print. You will attach them manually after WhatsApp opens.'
                    : 'For faster processing, combine related pages into one PDF when possible. Files stay on this device until you attach them in WhatsApp.'}</p>
                  <label htmlFor="order-files" onDragOver={(event) => event.preventDefault()} onDrop={dropFiles} className="mt-5 flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-royal/30 bg-royal/[0.03] p-5 text-center transition hover:border-royal/60 hover:bg-royal/[0.06]">
                    <UploadCloud size={28} className="text-royal" />
                    <span className="mt-3 font-semibold text-navy">Tap to choose or drop {selectedServiceId === 'printing' && orderType === 'mini-xerox' ? 'images' : 'files'}</span>
                    <span className="mt-1 text-xs leading-relaxed text-slate2/55">{selectedServiceId === 'printing' && orderType === 'mini-xerox' ? 'JPG, PNG, HEIC images only' : 'PDF, Word, PowerPoint, Excel, JPG, PNG, HEIC'} · Up to 5 files · 50 MB each</span>
                    <input id="order-files" type="file" multiple accept={selectedServiceId === 'printing' && orderType === 'mini-xerox' ? '.jpg,.jpeg,.png,.heic,.heif' : '.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.jpg,.jpeg,.png,.heic,.heif'} onChange={selectFiles} className="sr-only" />
                  </label>
                  {files.length > 0 && <ul className="mt-4 space-y-2">{files.map((file) => <li key={`${file.name}-${file.lastModified}`} className="flex items-center justify-between gap-3 rounded-xl bg-mist px-3 py-2 text-xs"><span className="min-w-0 break-all text-slate2/75">{file.name} <span className="text-slate2/45">({(file.size / 1024 / 1024).toFixed(1)} MB)</span></span><button type="button" aria-label={`Remove ${file.name}`} onClick={() => { void processFiles(files.filter((entry) => entry !== file)); }} className="shrink-0 rounded-lg p-2 text-slate2/50 hover:bg-red-50 hover:text-red-600"><Trash2 size={15} /></button></li>)}</ul>}
                  {fileError && <p className="mt-3 text-sm text-red-700" role="alert">{fileError}</p>}
                  {pagesInFile !== null && <p className="mt-3 text-sm font-semibold text-emerald-800" role="status">Pages detected: {pagesInFile}</p>}
                  {pageCountError && <p className="mt-3 text-xs text-amber-800" role="status">{pageCountError}</p>}
                  <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate2/55">
                    <ShieldCheck size={14} className="mt-0.5 shrink-0" />
                    <p className="min-w-0 flex-1">Files are not uploaded to this website. You choose whether to attach them to a WhatsApp message. See our{' '}
                      <Link to="/privacy-policy" className="font-semibold text-royal underline">Privacy Policy</Link>.
                    </p>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-5">
                  <div><h3 className="font-display text-xl font-semibold text-navy">Service options</h3><p className="mt-1 text-sm text-slate2/65">Select the service and finishing preferences you need.</p></div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div><label htmlFor="order-service" className="label">Service</label><select id="order-service" className="input" value={selectedServiceId} onChange={(event) => { const id = event.target.value as ServiceId; onServiceChange(id); setOrderType('document'); }} >{orderServices.map((service) => <option key={service.id} value={service.id}>{service.title}</option>)}</select></div>
                    {selectedServiceId === 'printing' && orderType === 'document' && <div><label htmlFor="order-pages" className="label">Pages in file</label><input id="order-pages" className="input" readOnly value={pagesInFile === null ? 'Upload a PDF to calculate' : pagesInFile} /><p className="mt-1 text-[11px] text-slate2/50">PDF pages are counted in your browser. Other formats need a quote.</p></div>}
                    {selectedServiceId === 'printing' && orderType === 'mini-xerox' && <div><label htmlFor="images-per-sheet" className="label">Images per sheet</label><select id="images-per-sheet" className="input" value={imagesPerSheet} onChange={(event) => setImagesPerSheet(event.target.value)}>{[['1', '1 (Full size)'], ['2', '2'], ['3', '3'], ['4', '4'], ['6', '6'], ['8', '8']].map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select><p className="mt-2 text-xs leading-relaxed text-slate2/60">Mini Xerox: {imageCopies} photo{imageCopies === 1 ? '' : 's'} on {miniXeroxSheets} physical sheet{miniXeroxSheets === 1 ? '' : 's'} · {printColour === 'bw' ? '₹5 per sheet' : 'colour quote required'}.</p></div>}
                    <div><label htmlFor="order-quantity" className="label">{selectedServiceId === 'printing' && orderType === 'mini-xerox' ? 'Copies of each image' : 'Quantity / copies'}</label><input id="order-quantity" type="number" min="1" max="10000" required className="input" value={quantity} onChange={(event) => setQuantity(event.target.value)} /></div>
                    {selectedServiceId === 'printing' && <div><label htmlFor="print-colour" className="label">Colour mode</label><select id="print-colour" className="input" value={printColour} onChange={(event) => setPrintColour(event.target.value as PrintColour)}><option value="bw">Black &amp; white</option><option value="colour">Colour</option><option value="mixed">Mixed (Colour + B&amp;W)</option></select></div>}
                    {selectedServiceId === 'printing' && <div><label htmlFor="paper-size" className="label">Paper size</label><select id="paper-size" className="input" value={paperSize} onChange={(event) => setPaperSize(event.target.value)}><option>A4</option><option>A3</option><option>Letter</option></select></div>}
                    {selectedServiceId === 'printing' && <div><label htmlFor="print-sides" className="label">Sides</label><select id="print-sides" className="input" value={sides} onChange={(event) => setSides(event.target.value as 'single' | 'double')}><option value="single">Single-sided</option><option value="double">Double-sided</option></select></div>}
                    {selectedServiceId === 'printing' && <div><label htmlFor="binding" className="label">Binding option</label><select id="binding" className="input" value={binding} onChange={(event) => setBinding(event.target.value as Binding)}><option value="none">No binding</option><option value="spiral">Spiral (+₹20 / copy)</option><option value="thermal">Thermal book (+₹15 / copy)</option></select></div>}
                  </div>
                  {selectedServiceId === 'printing' && <div className="grid gap-3 sm:grid-cols-2">
                    <label className="flex items-start gap-3 rounded-xl border border-navy/10 p-4"><input type="checkbox" checked={lamination} onChange={(event) => setLamination(event.target.checked)} className="mt-1 accent-royal" /><span><b className="block text-sm text-navy">Lamination</b><span className="text-xs text-slate2/60">₹40 per copy</span></span></label>
                    <label className="flex items-start gap-3 rounded-xl border border-navy/10 p-4"><input type="checkbox" checked={projectFolder} onChange={(event) => setProjectFolder(event.target.checked)} className="mt-1 accent-royal" /><span><b className="block text-sm text-navy">Project stick file / folder</b><span className="text-xs text-slate2/60">+₹10 per copy</span></span></label>
                  </div>}
                  {selectedServiceId === 'printing' && <label className="flex items-start gap-3 rounded-xl border border-navy/10 p-4"><input type="checkbox" checked={urgent} onChange={(event) => setUrgent(event.target.checked)} className="mt-1 accent-royal" /><span><b className="block text-sm text-navy">Urgent priority order</b><span className="text-xs text-slate2/60">+₹20 · subject to availability</span></span></label>}
                  <p className="text-xs leading-relaxed text-slate2/55">All amounts are indicative. Mixed-colour printing, colour Mini Xerox, special materials, and some service types require a confirmed quote.</p>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-5">
                  <div><h3 className="font-display text-xl font-semibold text-navy">Your contact details</h3><p className="mt-1 text-sm text-slate2/65">We will use these details to respond in WhatsApp.</p></div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div><label htmlFor="order-name" className="label">Your name</label><input id="order-name" className="input" autoComplete="name" minLength={2} required value={customerName} onChange={(event) => setCustomerName(event.target.value)} /></div>
                    <div><label htmlFor="order-phone" className="label">Phone number</label><input id="order-phone" type="tel" className="input" autoComplete="tel" required value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="+91 ..." /></div>
                    <div><label htmlFor="order-collection" className="label">Collection</label><select id="order-collection" className="input" value={collection} onChange={(event) => setCollection(event.target.value)}><option>Collect from the service centre</option><option>Please contact me to confirm</option></select></div>
                    <div className="sm:col-span-2"><label htmlFor="order-notes" className="label">Notes for the team (optional)</label><textarea id="order-notes" className="input min-h-24 resize-y" maxLength={500} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Deadline, binding details, or other instructions…" /></div>
                  </div>
                  <div className="rounded-2xl border border-navy/10 bg-white p-4">
                    <p className="text-sm font-semibold text-navy">Price estimate</p>
                    <div className="mt-2 flex justify-between gap-3 text-sm text-slate2/65"><span>{selectedServiceId === 'printing' && orderType === 'mini-xerox' ? `Mini Xerox (${miniXeroxSheets} printed sheet${miniXeroxSheets === 1 ? '' : 's'} · ${imageCopies} photos)` : `${selectedService.title} · ${pagesInFile ?? 'pages to confirm'} page(s) × ${count}`}</span><span className="font-semibold text-navy">{estimate === null ? 'Quote required' : formatPrice(estimate)}</span></div>
                    <div className="mt-3 flex justify-between border-t border-navy/10 pt-3 text-sm font-semibold text-navy"><span>Estimated total</span><span>{estimate === null ? 'Quote required' : formatPrice(estimate)}</span></div>
                  </div>
                  <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950"><p className="font-semibold">Manual confirmation and payment</p><p className="mt-1 text-xs">No online payment is collected. We will confirm your final price and arrange UPI or cash payment with you directly.</p></div>
                  {formError && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{formError}</p>}
                  {handoffStarted && <p className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900" role="status">WhatsApp opened. Attach your files there and press Send; your request is received only after you send the message.</p>}
                  <button type="button" onClick={showReview} className="btn-primary w-full">Review request <ArrowRight size={16} /></button>
                  <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, '')}`} className="inline-flex font-semibold text-royal hover:underline">Need help? Call {siteConfig.phone}</a>
                </div>
              )}

              <div className="grid gap-3 border-t border-navy/10 pt-5 sm:flex sm:items-center sm:justify-between">
                {step > 1 && <button type="button" onClick={() => setStep((current) => current - 1)} className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-navy/15 px-4 py-2.5 text-sm font-semibold text-navy hover:bg-mist sm:w-auto"><ArrowLeft size={15} /> Back</button>}
                {step < 3 && <button type="button" disabled={!canContinue} onClick={() => { setFileError(''); setFormError(''); setStep((current) => current + 1); }} className="btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-45 sm:ml-auto sm:w-auto">Next: {step === 1 ? 'Options' : 'Contact & review'} <ArrowRight size={15} /></button>}
              </div>
            </form>

            <aside className="space-y-5">
              <div className="rounded-3xl bg-navy p-6 text-white shadow-lift sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">Order estimate</p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{selectedService.title}</h3>
                <div className="mt-5 border-t border-white/10 pt-4 text-sm text-white/70">
                  <div className="flex justify-between gap-3"><span>Quantity</span><span className="font-semibold text-white">{count}</span></div>
                  {selectedServiceId === 'printing' && <div className="mt-2 flex justify-between gap-3"><span>Order type</span><span className="text-right font-semibold text-white">{orderType === 'document' ? 'Document Print' : 'Mini Xerox'}</span></div>}
                </div>
                <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.06] p-4"><p className="text-xs text-white/55">Indicative total</p><p className="mt-1 font-display text-3xl font-semibold text-accent">{estimate === null ? 'Quote required' : formatPrice(estimate)}</p></div>
                <p className="mt-4 text-xs leading-relaxed text-white/55">The team confirms the final amount and payment method with you before work begins.</p>
              </div>

              <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-soft">
                <h3 className="font-display text-lg font-semibold text-navy">What happens next</h3>
                <ol className="mt-4 space-y-4">
                  {[
                    ['Send your request', 'WhatsApp opens with your service choices and contact details.'],
                    ['Attach your files', 'Add the files manually in the WhatsApp chat; this site never uploads them.'],
                    ['Confirm and pay', 'We confirm the final quote and arrange direct UPI or cash payment.'],
                  ].map(([title, description], index) => (
                    <li key={title} className="flex gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-royal/10 text-royal"><span className="text-xs font-bold">0{index + 1}</span></span>
                      <span><span className="block text-sm font-semibold text-navy">{title}</span><span className="mt-1 block text-xs leading-relaxed text-slate2/60">{description}</span></span>
                    </li>
                  ))}
                </ol>
                <a href={whatsappLink('Hello VidyaHelp, I need help with my Digital Service Centre request.')} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-royal hover:underline"><MessageCircle size={16} /> Message the service team</a>
              </div>

              <div className="rounded-3xl border border-royal/15 bg-royal/[0.04] p-6">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-navy"><ShieldCheck size={18} className="text-royal" /> Privacy note</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate2/70">Your selected files remain in your browser. They are only shared if you manually attach them to WhatsApp. Do not send sensitive documents unless you are comfortable sharing them through that service.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
