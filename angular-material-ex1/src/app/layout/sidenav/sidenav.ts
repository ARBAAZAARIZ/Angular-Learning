// import { Component, ViewChild } from '@angular/core';
// import { MatIconModule } from '@angular/material/icon';
// import { MatListModule } from '@angular/material/list';
// import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
// import { MatToolbarModule } from '@angular/material/toolbar';
// import { RouterLinkWithHref, RouterOutlet } from '@angular/router';
// import { Navbar } from "../navbar/navbar";

// @Component({
//   selector: 'app-sidenav',

//   imports: [MatSidenavModule,
//     MatListModule,
//     MatIconModule,
//     RouterLinkWithHref,
//     MatToolbarModule,
//     RouterOutlet, Navbar],

//   templateUrl: './sidenav.html',
//   styleUrl: './sidenav.scss',
// })
// export class Sidenav {

//   @ViewChild('sidenav') sidenav!:MatSidenav;

//   opened = true;
//   events: string[] = [];

//   toggleSidenav() {
//      console.log('Toggling sidenav');
//     this.opened = !this.opened;
//     this.sidenav.toggle();
//   }

//   links=[
//     {
//       tittle:'Dashboard',path:'/dashboard',isActive:true
//     },
//     {
//       tittle:'User Form',path:'/user-form',isActive:false
//     },
//     {
//       tittle:'User Form',path:'/user-form',isActive:false
//     },
//     {
//       tittle:'Roles',path:'/roles',isActive:false
//     }
//   ]

// }



import { Component, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenav, MatSidenavModule, MatSidenavContent, MatSidenavContainer } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLinkWithHref, RouterOutlet } from '@angular/router';
import { Navbar } from "../navbar/navbar";
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';


@Component({
  selector: 'app-sidenav',
  standalone: true,
  imports: [
    MatSidenav,
    RouterOutlet,
    Navbar,
    MatListModule,
    MatIconModule,
    MatToolbarModule,
    RouterLinkWithHref,
    MatSidenavContent,
    MatSidenavContainer,
    CommonModule,
    MatCardModule
],
  templateUrl: './sidenav.html',
  styleUrl: './sidenav.scss',
})
export class Sidenav {
  @ViewChild('sidenav') sidenav!: MatSidenav;
  opened = true;

  toggleSidenav() {
    this.opened = !this.opened;
    this.sidenav.toggle();
  }

  navGroups = [
    {
      title: 'Dashboard',
      icon: 'dashboard',
      expanded: false,
      children: [
        { title: 'Overview', path: '/dashboard', icon: 'insights' },
        { title: 'Stats', path: '/dashboard/stats', icon: 'bar_chart' }
      ]
    },
    {
      title: 'User Management',
      icon: 'person',
      expanded: false,
      children: [
        { title: 'User Form', path: '/user-form', icon: 'edit' },
        { title: 'Roles', path: '/roles', icon: 'security' }
      ]
    },
    {
      title: 'Settings',
      icon: 'settings',
      expanded: false,
      children: [
        { title: 'Preferences', path: '/settings/preferences', icon: 'tune' },
        { title: 'Security', path: '/settings/security', icon: 'lock' }
      ]
    }
  ];

  toggleGroup(group: any) {
    group.expanded = !group.expanded;
  }


  longText = `MD Arbaaz Alam very good `;

}

