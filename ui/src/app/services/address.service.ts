import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AddressService {
  apiUrl: string = environment.apiUrl;
  constructor(private http: HttpClient) {}

  // Search for address on api.geo.admin.ch
  searchAddress(query: string): Observable<any> {
    const url = `https://api3.geo.admin.ch/rest/services/api/SearchServer?features=ch.bfs.gebaeude_wohnungs_register&type=featuresearch&searchText=${query}`;
    return this.http.get(url);
  }

  // get building details from api3.geo.admin.ch
  getBuildingDetails(featureId: string): Observable<any> {
    const url = `https://api3.geo.admin.ch/rest/services/api/MapServer/ch.bfs.gebaeude_wohnungs_register/${featureId}?returnGeometry=false`;
    return this.http.get(url);
  }

  // grab the co2 data from api3.geo.admin.ch
  getCO2Data(egid: string): Observable<any> {
    const formattedEgid = egid.replace(/_.*/, '');
    const url = `https://api3.geo.admin.ch/rest/services/api/MapServer/ch.bafu.klima-co2_ausstoss_gebaeude/${formattedEgid}`;
    return this.http.get(url);
  }

  // grab the solar data from api3.geo.admin.ch
  getSolarData(gkode: number, gkodn: number): Observable<any> {
    const url = `https://api3.geo.admin.ch//rest/services/api/MapServer/identify?geometryType=esriGeometryPoint&returnGeometry=true&layers=all:ch.bfe.solarenergie-eignung-daecher&geometry=${gkode},${gkodn}&tolerance=0&order=distance&lang=fr&sr=2056`;
    return this.http.get(url);
  }

  // get part of building equiped with solar panels in percentage in a town from backend
  getPartOfBuildingEquiped(ofsNumber: number): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}SolarInstallations/${ofsNumber}`);
  }
}
