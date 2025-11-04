import asyncHandler from 'express-async-handler';
import PDFDocument from 'pdfkit';
import Order from '../models/orderModel.js';
import Project from '../models/projectModel.js';

// --- Functions remain the same, but with added checks ---

const addOrderItems = asyncHandler(async (req, res) => {
  const { project, creditsBought, pricePerCredit, totalPrice } = req.body;
  if (!project || !creditsBought || creditsBought === 0) {
    res.status(400); throw new Error('No order items');
  } else {
    const projectToUpdate = await Project.findById(project);
    if (!projectToUpdate) {
        res.status(404); throw new Error('Project not found');
    }
    if (projectToUpdate.creditsAvailable < creditsBought) {
        res.status(400); throw new Error('Not enough credits available');
    }
    const order = new Order({
      user: req.user._id, project, creditsBought, pricePerCredit, totalPrice, isPaid: true, paidAt: Date.now(),
    });
    const createdOrder = await order.save();
    projectToUpdate.creditsAvailable -= creditsBought;
    projectToUpdate.creditsSold = (projectToUpdate.creditsSold || 0) + creditsBought;
    await projectToUpdate.save();
    res.status(201).json(createdOrder);
  }
});

const getMyOrders = asyncHandler(async (req, res) => {
    const orders = await Order.find({ user: req.user._id }).populate('project', 'title');
    res.json(orders);
});

const getOrderCertificate = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id).populate('user', 'name').populate('project', 'title');

    if (!order) { res.status(404); throw new Error('Order not found'); }
    if (order.user._id.toString() !== req.user._id.toString()) { res.status(401); throw new Error('Not authorized'); }
    
    // NEW: Check if the populated project exists
    if (!order.project) {
        res.status(404); throw new Error('Associated project for this order no longer exists.');
    }

    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=certificate-${order._id}.pdf`);
    doc.pipe(res);
    doc.fontSize(24).font('Helvetica-Bold').text('Certificate of Carbon Offset', { align: 'center' });
    doc.moveDown(2);
    doc.fontSize(14).font('Helvetica').text('This document certifies that:', { align: 'center' });
    doc.fontSize(18).font('Helvetica-Bold').text(order.user.name, { align: 'center' });
    doc.moveDown(1);
    doc.fontSize(12).font('Helvetica').text('has successfully offset carbon emissions by supporting the following project:', { align: 'center' });
    doc.fontSize(16).font('Helvetica-Bold').text(order.project.title, { align: 'center' });
    doc.moveDown(1.5);
    doc.fontSize(14).text(`Credits Purchased:`, { continued: true });
    doc.font('Helvetica-Bold').text(` ${order.creditsBought} tCO₂`);
    doc.moveDown(0.5);
    doc.fontSize(12).text(`Date of Issue: ${new Date(order.createdAt).toLocaleDateString()}`);
    doc.text(`Certificate ID: ${order._id}`);
    doc.moveDown(4);
    doc.fontSize(10).text('GreenTonne Inc.', { align: 'center' });
    doc.end();
});

const getOrderReceipt = asyncHandler(async (req, res) => {
    const order = await Order.findById(req.params.id).populate('user', 'name email').populate('project', 'title');

    if (!order) { res.status(404); throw new Error('Order not found'); }
    if (order.user._id.toString() !== req.user._id.toString()) { res.status(401); throw new Error('Not authorized'); }

    // NEW: Check if the populated project exists
    if (!order.project) {
        res.status(404); throw new Error('Associated project for this order no longer exists.');
    }

    const doc = new PDFDocument({ size: 'A4', margin: 50 });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=receipt-${order._id}.pdf`);
    doc.pipe(res);
    doc.fontSize(20).font('Helvetica-Bold').text('INVOICE / RECEIPT', { align: 'center' });
    doc.moveDown(2);
    doc.fontSize(12).font('Helvetica-Bold').text('Bill To:');
    doc.font('Helvetica').text(order.user.name);
    doc.text(order.user.email);
    doc.moveDown(1);
    doc.font('Helvetica-Bold').text(`Order ID: ${order._id}`);
    doc.font('Helvetica').text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`);
    doc.moveDown(2);
    doc.font('Helvetica-Bold');
    doc.text('Description', 50, 250);
    doc.text('Qty', 300, 250, { width: 50, align: 'right' });
    doc.text('Unit Price', 350, 250, { width: 80, align: 'right' });
    doc.text('Total', 450, 250, { width: 80, align: 'right' });
    doc.lineCap('butt').moveTo(50, 270).lineTo(550, 270).stroke();
    doc.font('Helvetica');
    doc.text(`Carbon Credits - ${order.project.title}`, 50, 280, {width: 250});
    doc.text(order.creditsBought, 300, 280, { width: 50, align: 'right' });
    doc.text(`$${order.pricePerCredit.toFixed(2)}`, 350, 280, { width: 80, align: 'right' });
    doc.text(`$${order.totalPrice.toFixed(2)}`, 450, 280, { width: 80, align: 'right' });
    doc.lineCap('butt').moveTo(50, 300).lineTo(550, 300).stroke();
    doc.moveDown(2);
    doc.font('Helvetica-Bold').text(`Total Paid: $${order.totalPrice.toFixed(2)}`, { align: 'right' });
    doc.end();
});

export { addOrderItems, getMyOrders, getOrderCertificate, getOrderReceipt };