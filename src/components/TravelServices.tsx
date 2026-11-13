import { busGuides, trainGuides, travelChecked } from "@/config/travel-services";
import type { Mode } from "@/config/reach";

export function TravelServices({ originId, mode, onChooseAmbala }: {
  originId: string;
  mode: Mode;
  onChooseAmbala: () => void;
}) {
  const trains = mode === "train" ? trainGuides[originId] : undefined;
  const buses = mode === "bus" ? busGuides[originId] : undefined;
  if (!trains && !buses) return null;

  return (
    <section className="travel-services" aria-label="Services and booking links">
      <h3>{trains ? "Trains to Patiala" : "Bus services"}</h3>
      <p className="travel-services-note">
        Last checked <time dateTime={travelChecked.date}>{travelChecked.label}</time>.
        {trains ? " Selected regular services; all times are IST, in 24-hour format. Recheck for your travel date." : " Check departures for your travel date before booking."}
      </p>
      <p className="travel-services-note">{(trains ?? buses)?.note}</p>
      {trains && <>
        {trains.services.length > 0 && <>
          <ul className="travel-service-list">
            {trains.services.map((train) => (
              <li key={train.number}>
                <div className="travel-service-heading">
                  <b>{train.number} · {train.name}</b>
                  <a href={`https://www.ixigo.com/trains/${train.number}`} target="_blank" rel="noopener noreferrer" aria-label={`View schedule for ${train.number} ${train.name} (opens in a new tab)`}>Schedule ↗</a>
                </div>
                <p className="travel-service-route">{train.from} → Patiala (PTA)</p>
                <dl className="travel-service-facts">
                  <div><dt>Departs</dt><dd>{train.departure}</dd></div>
                  <div><dt>Arrives</dt><dd>{train.arrival}</dd></div>
                  <div><dt>Journey</dt><dd>{train.duration}</dd></div>
                  <div><dt>Runs from here</dt><dd>{train.days}</dd></div>
                </dl>
              </li>
            ))}
          </ul>
          <p className="travel-services-note">Times cover the train journey to Patiala station. Allow extra time to reach campus. Fares and seats depend on your date and class.</p>
        </>}
        <div className="travel-service-links">
          {originId === "chandigarh" && <button type="button" onClick={onChooseAmbala}>See Ambala trains →</button>}
          <a href={trains.source} target="_blank" rel="noopener noreferrer">{trains.services.length ? "Check dates & book on ixigo ↗" : "View route alternatives on ixigo ↗"}</a>
          <a href="https://www.irctc.co.in/nget/train-search" target="_blank" rel="noopener noreferrer">Book on IRCTC ↗</a>
          <a href="https://enquiry.indianrail.gov.in/mntes/" target="_blank" rel="noopener noreferrer">Check running status on NTES ↗</a>
        </div>
      </>}
      {buses && <>
        <ul className="travel-service-list">
          {buses.services.map((bus) => (
            <li key={bus.href}>
              <div className="travel-service-heading"><b>{bus.operator}</b></div>
              <p className="travel-service-route">{bus.route}</p>
              <dl className="travel-bus-stops">
                <div><dt>Board</dt><dd>{bus.boarding}</dd></div>
                <div><dt>Get off</dt><dd>{bus.arrival}</dd></div>
              </dl>
              <p className="travel-services-note">{bus.details}</p>
              <a href={bus.href} target="_blank" rel="noopener noreferrer">Check departures & book with PRTC ↗</a>
            </li>
          ))}
        </ul>
        <div className="travel-service-links">
          <a href={buses.source} target="_blank" rel="noopener noreferrer">{buses.services.length ? "Official PRTC route source ↗" : "PRTC booking & enquiries ↗"}</a>
        </div>
      </>}
    </section>
  );
}
