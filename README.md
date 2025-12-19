# Taighun Interactive Map

An interactive map application for your RPG project, built with HTML, Tailwind CSS, and JavaScript.

## Features

- **Interactive Navigation**: Click on cities and locations to explore detailed maps
- **Zoom & Pan**: Use mouse wheel to zoom, click and drag to pan around maps
- **Breadcrumb Navigation**: Track your location history and jump back to any previous map
- **Responsive Design**: Works on desktop browsers with a modern, RPG-themed interface
- **Easy Configuration**: JSON-based map configuration system

## Setup

1. **Add Your Images**: Place your map images in the `images/` folder:
   - `ibexus.png` (main map)
   - `capital-city.png`
   - `northern-village.png`
   - `eastern-port.png`

2. **Configure Maps**: Edit `maps.json` to customize your maps:
   - Add new maps to the `maps` object
   - Define clickable areas with coordinates (x, y) and radius
   - Link maps together using the `linkedMap` property
   - Set parent maps for navigation hierarchy

3. **Run the Application**: Open `index.html` in a web browser

## File Structure

```
taighun-mapa-interativo/
├── index.html          # Main HTML file
├── app.js             # JavaScript application logic
├── maps.json          # Map configuration file
├── images/            # Map images directory
│   └── README.md      # Image guidelines
└── README.md          # This file
```

## Configuration Guide

### maps.json Structure

```json
{
  "maps": {
    "map-id": {
      "id": "map-id",
      "name": "Display Name",
      "image": "images/map-file.png",
      "description": "Map description",
      "parentMap": "parent-map-id",
      "clickableAreas": [
        {
          "name": "Location Name",
          "x": 450,           // X coordinate on image
          "y": 300,           // Y coordinate on image
          "radius": 40,       // Clickable area radius
          "linkedMap": "linked-map-id",
          "tooltip": "Hover text"
        }
      ]
    }
  },
  "startingMap": "ibexus"
}
```

### Finding Coordinates

To find the x, y coordinates for clickable areas:
1. Open your map image in an image editor (like GIMP, Photoshop, or Paint.NET)
2. Hover over the location you want to make clickable
3. Note the x, y coordinates shown in the editor
4. Add these values to your `maps.json` configuration

### Adding a New Map

1. Add the image to the `images/` folder
2. Add a new entry in `maps.json`:
```json
"new-location": {
  "id": "new-location",
  "name": "New Location",
  "image": "images/new-location.png",
  "description": "Description of the location",
  "parentMap": "ibexus",
  "clickableAreas": []
}
```
3. Link to it from another map by adding a clickable area

## Controls

- **Click**: Navigate to linked locations
- **Mouse Wheel**: Zoom in/out
- **Click + Drag**: Pan around the map
- **Back Button**: Return to parent map
- **Reset View**: Reset zoom and position
- **Breadcrumb**: Click any previous location to jump back

## Customization

### Styling
- Colors and styling can be modified in the `<style>` section of `index.html`
- The app uses Tailwind CSS for utility classes
- Current theme: Dark fantasy RPG aesthetic

### Animations
- Clickable areas have a pulsing animation
- Hover effects show location tooltips
- Smooth transitions between zoom levels

## Browser Compatibility

Works in modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari

## Tips

- Start with low-resolution placeholder images to test your configuration
- Use consistent image sizes for better visual experience
- Test clickable area coordinates by clicking around the map
- Keep the radius values proportional to your image size
- Use descriptive names for easy navigation

## Troubleshooting

**Images not loading?**
- Check that image paths in `maps.json` match actual file names
- Ensure images are in the `images/` folder
- Check browser console (F12) for errors

**Clickable areas in wrong position?**
- Verify x, y coordinates match your image dimensions
- Ensure you're using the actual pixel coordinates from the image

**Can't click on areas?**
- Increase the `radius` value in maps.json
- Make sure `linkedMap` is set to a valid map ID

Enjoy your interactive RPG map!
