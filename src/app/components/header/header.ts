import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone:true,
  imports: [RouterLink,CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  nav=[
    {id:1,title:"Home",link:""},
    {id:2,title:"About",link:"/about"},
    {id:3,title:"Contact",link:"/contact"},
    {id:4,title:"Projects",link:"/projects"},
  ]
}
