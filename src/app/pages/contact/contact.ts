import { Component } from '@angular/core';
import { Navbar } from '../../components/common/navbar/navbar';
import { Footer } from '../../components/common/footer/footer';
import { Banner } from '../../components/common/banner/banner';
import { ContactInfo } from '../../components/contact/contact-info/contact-info';
import { ContactForm } from '../../components/contact/contact-form/contact-form';
import { ContactMap } from '../../components/contact/contact-map/contact-map';

@Component({
  selector: 'app-contact',
  imports: [Navbar, Footer, Banner, ContactInfo, ContactForm, ContactMap],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {


}
