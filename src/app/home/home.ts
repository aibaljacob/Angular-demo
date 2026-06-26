import { Component } from '@angular/core';
import { Carousel } from "../carousel/carousel";
import { Navbar } from "../navbar/navbar";
import { Accordian } from "../accordian/accordian";

@Component({
  selector: 'app-home',
  imports: [Carousel, Navbar, Accordian],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
