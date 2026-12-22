import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { Enquiry } from './enquiry/enquiry';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footer, Enquiry],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
