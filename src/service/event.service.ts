import { Subject } from 'rxjs';
// import { ConfigService } from './config.service';

export default class EventService {
  //////////
  private static _instance: EventService;
  public static get inst() {
    return this._instance || (this._instance = new EventService());
  }
  //////////

  static readonly Evt = {
    error: 'error',
    permission: 'permission',
    clearScheduleEvents: 'clearScheduleEvents',
    notifyAlert: 'notifyAlert',
  };

  //////////

  static readonly eventBus = new Subject<{
    eventName: string;
    eventData: any;
  }>();
  static readonly eventBus$ = EventService.eventBus.asObservable();

  constructor() { }

  //////////

  static publish(eventName: string, eventData: any = {}) {
    EventService.eventBus.next({
      eventName: eventName,
      eventData: eventData,
    });
  }

  //////////
} // end of class
