const puppeteer = require('puppeteer');
const Person = require('../models/Person');

exports.addPerson = async (req, res) => {
  const person = await Person.create({ ...req.body, created_by: req.user.id, updated_by: req.user.id });
  return res.status(201).json(person);
};

exports.updatePerson = async (req, res) => {
  const person = await Person.findByIdAndUpdate(
    req.params.id,
    { ...req.body, updated_by: req.user.id },
    { new: true }
  );
  if (!person) return res.status(404).json({ message: 'Person not found' });
  return res.json(person);
};

exports.getPersons = async (_req, res) => {
  const people = await Person.find().lean();
  return res.json(people);
};

exports.getPersonById = async (req, res) => {
  const person = await Person.findById(req.params.id).populate('father_id mother_id spouses created_by updated_by', 'name');
  if (!person) return res.status(404).json({ message: 'Person not found' });
  return res.json(person);
};

function buildTree(person, all) {
  const children = all.filter((p) => p.father_id?.toString() === person._id.toString() || p.mother_id?.toString() === person._id.toString());
  return {
    id: person._id.toString(),
    name: person.name,
    attributes: {
      gender: person.gender || '-',
      born: person.date_of_birth ? new Date(person.date_of_birth).toLocaleDateString('ur-PK') : '-'
    },
    children: children.map((child) => buildTree(child, all))
  };
}

exports.getFamilyTree = async (_req, res) => {
  const all = await Person.find().lean();
  const roots = all.filter((p) => !p.father_id && !p.mother_id);
  return res.json(roots.map((root) => buildTree(root, all)));
};

exports.exportPersonPdf = async (req, res) => {
  const person = await Person.findById(req.params.id)
    .populate('father_id mother_id spouses created_by updated_by', 'name')
    .lean();

  if (!person) return res.status(404).json({ message: 'Person not found' });

  const html = `
  <html lang="ur" dir="rtl">
    <body style="font-family: Arial, sans-serif; direction: rtl; padding: 24px;">
      <h1>گوندل جٹ خاندان شجرہ نسب</h1>
      <h2>${person.name}</h2>
      <p><strong>پیدائش:</strong> ${person.date_of_birth ? new Date(person.date_of_birth).toLocaleDateString('ur-PK') : '-'}</p>
      <p><strong>والد:</strong> ${person.father_id?.name || '-'}</p>
      <p><strong>والدہ:</strong> ${person.mother_id?.name || '-'}</p>
      <p><strong>شریک حیات:</strong> ${person.spouses?.map((s) => s.name).join('، ') || '-'}</p>
      <p><strong>نوٹس:</strong> ${person.notes || '-'}</p>
      <hr/>
      <p><strong>بنایا:</strong> ${person.created_by?.name || '-'}</p>
      <p><strong>اپڈیٹ کیا:</strong> ${person.updated_by?.name || '-'}</p>
    </body>
  </html>`;

  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  const pdf = await page.pdf({ format: 'A4', printBackground: true });
  await browser.close();

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${person.name}-report.pdf"`);
  return res.send(pdf);
};
