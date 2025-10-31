import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RoleService {

  constructor(private http: HttpClient) { }

 private bsaeUrl = 'http://localhost:8081/api/roles';


  loadAllActiveRoles() {
    return this.http.get(this.bsaeUrl + '/activeRoles');
  }

  createNewRole(roleData:any){
    return this.http.post(this.bsaeUrl,roleData);
  }

  editRole(roleId:any, roleData:any){
    return this.http.put(this.bsaeUrl + `/${roleId}`,roleData);
  }

  softDeleteRole(roleId:any){
    return this.http.delete(this.bsaeUrl + `/${roleId}`);
  }

  toogleRoleStatus(roleId:any){
    return this.http.patch(this.bsaeUrl +`/changeStatus/${roleId}`,{});
  }


}
